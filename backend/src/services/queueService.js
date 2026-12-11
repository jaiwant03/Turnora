import { Clinic } from '../models/Clinic.js';
import { QUEUE_STATUS, QueueSession } from '../models/QueueSession.js';
import { ACTIVE_TOKEN_STATUSES, QueueToken, TOKEN_STATUS } from '../models/QueueToken.js';
import { emitQueueEvent } from '../sockets/queueSocket.js';
import { AppError } from '../utils/AppError.js';

export function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

async function assertClinicOwner(clinicId, ownerId) {
  const clinic = await Clinic.findById(clinicId);
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }
  if (clinic.ownerId.toString() !== ownerId.toString()) {
    throw new AppError('You are not authorized to manage this clinic.', 403, 'FORBIDDEN');
  }
  return clinic;
}

/**
 * Builds a sanitized queue snapshot safe for broadcasting to rooms.
 * Patient PII (emails, phone numbers) is never included.
 */
export async function buildQueueSnapshot(sessionId, { includePatientNames = false } = {}) {
  const session = await QueueSession.findById(sessionId).lean();
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }

  const clinic = await Clinic.findById(session.clinicId).lean();
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }

  let query = QueueToken.find({ sessionId: session._id }).sort({ tokenNumber: 1 });
  if (includePatientNames) {
    query = query.populate('patientId', 'name');
  }
  const tokens = await query.lean();

  const mapToken = (t) => ({
    _id: t._id,
    tokenNumber: t.tokenNumber,
    status: t.status,
    joinedAt: t.joinedAt,
    calledAt: t.calledAt,
    startedAt: t.startedAt,
    completedAt: t.completedAt,
    ...(includePatientNames && t.patientId && typeof t.patientId === 'object'
      ? { patientName: t.patientId.name }
      : {})
  });

  const waitingTokens = tokens.filter((t) => t.status === TOKEN_STATUS.WAITING).map(mapToken);
  const calledToken = tokens.find((t) => t.status === TOKEN_STATUS.CALLED);
  const servingToken = tokens.find((t) => t.status === TOKEN_STATUS.SERVING);
  const completedCount = tokens.filter((t) => t.status === TOKEN_STATUS.COMPLETED).length;
  const skippedCount = tokens.filter((t) => t.status === TOKEN_STATUS.SKIPPED).length;
  const cancelledCount = tokens.filter((t) => t.status === TOKEN_STATUS.CANCELLED).length;

  return {
    session: {
      _id: session._id,
      clinicId: session.clinicId,
      sessionDate: session.sessionDate,
      status: session.status,
      nextTokenNumber: session.nextTokenNumber,
      currentServingTokenId: session.currentServingTokenId,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt
    },
    clinic: {
      _id: clinic._id,
      name: clinic.name,
      averageServiceMinutes: clinic.averageServiceMinutes
    },
    stats: {
      waitingCount: waitingTokens.length,
      completedCount,
      skippedCount,
      cancelledCount,
      estimatedWaitForNewJoinMinutes: waitingTokens.length * clinic.averageServiceMinutes
    },
    currentToken: servingToken
      ? mapToken(servingToken)
      : calledToken
        ? mapToken(calledToken)
        : null,
    waitingTokens,
    recentTokens: tokens
      .filter((t) =>
        [TOKEN_STATUS.COMPLETED, TOKEN_STATUS.SKIPPED, TOKEN_STATUS.CANCELLED].includes(t.status)
      )
      .slice(-10)
      .reverse()
      .map(mapToken)
  };
}

export async function createQueueSession(ownerId, { clinicId, sessionDate }) {
  await assertClinicOwner(clinicId, ownerId);

  const existingActive = await QueueSession.findOne({
    clinicId,
    status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
  });
  if (existingActive) {
    throw new AppError(
      'An active queue session already exists for this clinic. Close it before opening a new one.',
      409,
      'ACTIVE_QUEUE_EXISTS'
    );
  }

  const session = await QueueSession.create({
    clinicId,
    sessionDate: sessionDate || getTodayDateString(),
    status: QUEUE_STATUS.OPEN,
    nextTokenNumber: 1
  });

  const snapshot = await buildQueueSnapshot(session._id, { includePatientNames: true });
  emitQueueEvent(session._id, clinicId, 'queue:updated', {
    snapshot: await buildQueueSnapshot(session._id, { includePatientNames: false })
  });
  return snapshot;
}

export async function getClinicQueue(clinicId, requester = null) {
  const clinic = await Clinic.findById(clinicId).lean();
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }

  const isOwner = requester && clinic.ownerId.toString() === requester._id.toString();

  const session = await QueueSession.findOne({ clinicId })
    .sort({ status: 1, createdAt: -1 })
    .lean();

  // Prefer OPEN or PAUSED session if one exists
  const activeSession =
    (await QueueSession.findOne({
      clinicId,
      status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
    }).lean()) || session;

  if (!activeSession) {
    return null;
  }

  return buildQueueSnapshot(activeSession._id, { includePatientNames: Boolean(isOwner) });
}

export async function getQueueById(sessionId, requester = null) {
  const session = await QueueSession.findById(sessionId).lean();
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }
  const clinic = await Clinic.findById(session.clinicId).lean();
  const isOwner = requester && clinic && clinic.ownerId.toString() === requester._id.toString();
  return buildQueueSnapshot(sessionId, { includePatientNames: Boolean(isOwner) });
}

export async function joinQueue(patientId, { clinicId, sessionId }) {
  let targetSession;
  if (sessionId) {
    targetSession = await QueueSession.findById(sessionId);
  } else {
    targetSession = await QueueSession.findOne({
      clinicId,
      status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
    });
  }

  if (!targetSession) {
    throw new AppError('No active queue session found for this clinic.', 404, 'QUEUE_NOT_FOUND');
  }

  if (targetSession.status === QUEUE_STATUS.CLOSED) {
    throw new AppError('This queue session is closed and no longer accepting patients.', 400, 'QUEUE_CLOSED');
  }

  // Prevent duplicate active token for the same patient in this session
  const existingActiveToken = await QueueToken.findOne({
    sessionId: targetSession._id,
    patientId,
    status: { $in: ACTIVE_TOKEN_STATUSES }
  });
  if (existingActiveToken) {
    throw new AppError(
      `You already have an active token (#${existingActiveToken.tokenNumber}) in this queue.`,
      409,
      'ALREADY_IN_QUEUE'
    );
  }

  // Atomically allocate the next sequential token number on the session
  const sessionBeforeIncrement = await QueueSession.findOneAndUpdate(
    {
      _id: targetSession._id,
      status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
    },
    { $inc: { nextTokenNumber: 1 } },
    { new: false }
  );

  if (!sessionBeforeIncrement) {
    throw new AppError('Queue session is no longer accepting joins.', 400, 'QUEUE_CLOSED');
  }

  const allocatedNumber = sessionBeforeIncrement.nextTokenNumber;

  let token;
  try {
    token = await QueueToken.create({
      clinicId: targetSession.clinicId,
      sessionId: targetSession._id,
      patientId,
      tokenNumber: allocatedNumber,
      status: TOKEN_STATUS.WAITING,
      joinedAt: new Date()
    });
  } catch (err) {
    if (err?.code === 11000) {
      throw new AppError('You already have an active token in this queue.', 409, 'ALREADY_IN_QUEUE');
    }
    throw err;
  }

  const clinic = await Clinic.findById(targetSession.clinicId).lean();
  const activeAheadCount = await QueueToken.countDocuments({
    sessionId: targetSession._id,
    status: { $in: ACTIVE_TOKEN_STATUSES },
    tokenNumber: { $lt: token.tokenNumber }
  });

  const waitingAheadCount = await QueueToken.countDocuments({
    sessionId: targetSession._id,
    status: TOKEN_STATUS.WAITING,
    tokenNumber: { $lt: token.tokenNumber }
  });

  const snapshot = await buildQueueSnapshot(targetSession._id, { includePatientNames: false });
  emitQueueEvent(targetSession._id, targetSession.clinicId, 'queue:updated', { snapshot });

  return {
    token: token.toJSON(),
    peopleAhead: activeAheadCount,
    queuePosition: waitingAheadCount + 1,
    estimatedWaitMinutes: activeAheadCount * (clinic?.averageServiceMinutes || 10),
    isEstimate: true
  };
}

export async function callNextPatient(ownerId, sessionId) {
  const session = await QueueSession.findById(sessionId);
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }

  await assertClinicOwner(session.clinicId, ownerId);

  if (session.status === QUEUE_STATUS.PAUSED) {
    throw new AppError('Cannot call next patient while the queue is paused.', 400, 'QUEUE_PAUSED');
  }
  if (session.status === QUEUE_STATUS.CLOSED) {
    throw new AppError('Cannot call next patient in a closed queue.', 400, 'QUEUE_CLOSED');
  }

  // Business rule: prevent calling multiple patients simultaneously
  const activeInProgress = await QueueToken.findOne({
    sessionId: session._id,
    status: { $in: [TOKEN_STATUS.CALLED, TOKEN_STATUS.SERVING] }
  });
  if (activeInProgress) {
    throw new AppError(
      `Token #${activeInProgress.tokenNumber} is currently ${activeInProgress.status}. Complete or skip it before calling the next patient.`,
      409,
      'ACTIVE_TOKEN_IN_PROGRESS'
    );
  }

  const nextToken = await QueueToken.findOneAndUpdate(
    { sessionId: session._id, status: TOKEN_STATUS.WAITING },
    { $set: { status: TOKEN_STATUS.CALLED, calledAt: new Date() } },
    { sort: { tokenNumber: 1 }, new: true }
  );

  if (!nextToken) {
    throw new AppError('No waiting patients in the queue.', 400, 'NO_WAITING_PATIENTS');
  }

  session.currentServingTokenId = nextToken._id;
  await session.save();

  const publicSnapshot = await buildQueueSnapshot(session._id, { includePatientNames: false });
  emitQueueEvent(session._id, session.clinicId, 'token:called', {
    tokenNumber: nextToken.tokenNumber,
    tokenId: nextToken._id,
    snapshot: publicSnapshot
  });
  emitQueueEvent(session._id, session.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return buildQueueSnapshot(session._id, { includePatientNames: true });
}

export async function pauseQueue(ownerId, sessionId) {
  const session = await QueueSession.findById(sessionId);
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }

  await assertClinicOwner(session.clinicId, ownerId);

  if (session.status !== QUEUE_STATUS.OPEN) {
    throw new AppError(`Cannot pause a queue that is ${session.status}.`, 400, 'INVALID_QUEUE_STATE');
  }

  session.status = QUEUE_STATUS.PAUSED;
  await session.save();

  const publicSnapshot = await buildQueueSnapshot(session._id, { includePatientNames: false });
  emitQueueEvent(session._id, session.clinicId, 'queue:paused', { snapshot: publicSnapshot });
  emitQueueEvent(session._id, session.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return buildQueueSnapshot(session._id, { includePatientNames: true });
}

export async function resumeQueue(ownerId, sessionId) {
  const session = await QueueSession.findById(sessionId);
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }

  await assertClinicOwner(session.clinicId, ownerId);

  if (session.status !== QUEUE_STATUS.PAUSED) {
    throw new AppError(`Cannot resume a queue that is ${session.status}.`, 400, 'INVALID_QUEUE_STATE');
  }

  session.status = QUEUE_STATUS.OPEN;
  await session.save();

  const publicSnapshot = await buildQueueSnapshot(session._id, { includePatientNames: false });
  emitQueueEvent(session._id, session.clinicId, 'queue:resumed', { snapshot: publicSnapshot });
  emitQueueEvent(session._id, session.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return buildQueueSnapshot(session._id, { includePatientNames: true });
}

export async function closeQueue(ownerId, sessionId) {
  const session = await QueueSession.findById(sessionId);
  if (!session) {
    throw new AppError('Queue session not found.', 404, 'QUEUE_NOT_FOUND');
  }

  await assertClinicOwner(session.clinicId, ownerId);

  if (session.status === QUEUE_STATUS.CLOSED) {
    throw new AppError('Queue session is already closed.', 400, 'QUEUE_ALREADY_CLOSED');
  }

  const now = new Date();
  await QueueToken.updateMany(
    {
      sessionId: session._id,
      status: { $in: [TOKEN_STATUS.WAITING, TOKEN_STATUS.CALLED] }
    },
    { $set: { status: TOKEN_STATUS.CANCELLED, completedAt: now } }
  );

  session.status = QUEUE_STATUS.CLOSED;
  session.currentServingTokenId = null;
  await session.save();

  const publicSnapshot = await buildQueueSnapshot(session._id, { includePatientNames: false });
  emitQueueEvent(session._id, session.clinicId, 'queue:closed', { snapshot: publicSnapshot });
  emitQueueEvent(session._id, session.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return buildQueueSnapshot(session._id, { includePatientNames: true });
}
