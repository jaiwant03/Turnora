import { Clinic } from '../models/Clinic.js';
import { QueueSession } from '../models/QueueSession.js';
import { ACTIVE_TOKEN_STATUSES, QueueToken, TOKEN_STATUS } from '../models/QueueToken.js';
import { emitQueueEvent } from '../sockets/queueSocket.js';
import { AppError } from '../utils/AppError.js';
import { buildQueueSnapshot } from './queueService.js';

const ALLOWED_STAFF_TRANSITIONS = Object.freeze({
  [TOKEN_STATUS.WAITING]: [TOKEN_STATUS.CANCELLED],
  [TOKEN_STATUS.CALLED]: [TOKEN_STATUS.SERVING, TOKEN_STATUS.SKIPPED, TOKEN_STATUS.CANCELLED],
  [TOKEN_STATUS.SERVING]: [TOKEN_STATUS.COMPLETED, TOKEN_STATUS.SKIPPED, TOKEN_STATUS.CANCELLED],
  [TOKEN_STATUS.COMPLETED]: [],
  [TOKEN_STATUS.SKIPPED]: [],
  [TOKEN_STATUS.CANCELLED]: []
});

const EVENT_BY_STATUS = Object.freeze({
  [TOKEN_STATUS.SERVING]: 'token:serving',
  [TOKEN_STATUS.COMPLETED]: 'token:completed',
  [TOKEN_STATUS.SKIPPED]: 'token:skipped'
});

export function calculateTokenMetrics(token, sessionTokens, averageServiceMinutes) {
  if (!ACTIVE_TOKEN_STATUSES.includes(token.status)) {
    return {
      peopleAhead: 0,
      queuePosition: null,
      estimatedWaitMinutes: 0,
      isEstimate: true
    };
  }

  if (token.status === TOKEN_STATUS.CALLED || token.status === TOKEN_STATUS.SERVING) {
    return {
      peopleAhead: 0,
      queuePosition: 0,
      estimatedWaitMinutes: 0,
      isEstimate: true
    };
  }

  const activeAhead = sessionTokens.filter(
    (t) => ACTIVE_TOKEN_STATUSES.includes(t.status) && t.tokenNumber < token.tokenNumber
  ).length;

  const waitingAhead = sessionTokens.filter(
    (t) => t.status === TOKEN_STATUS.WAITING && t.tokenNumber < token.tokenNumber
  ).length;

  return {
    peopleAhead: activeAhead,
    queuePosition: waitingAhead + 1,
    estimatedWaitMinutes: activeAhead * averageServiceMinutes,
    isEstimate: true
  };
}

export async function getMyTokens(patientId) {
  const tokens = await QueueToken.find({ patientId })
    .sort({ joinedAt: -1 })
    .limit(25)
    .populate('clinicId', 'name address contactNumber averageServiceMinutes')
    .populate('sessionId', 'sessionDate status currentServingTokenId')
    .lean();

  const activeSessionIds = [
    ...new Set(
      tokens
        .filter((t) => ACTIVE_TOKEN_STATUSES.includes(t.status) && t.sessionId)
        .map((t) => t.sessionId._id.toString())
    )
  ];

  const sessionTokensMap = new Map();
  if (activeSessionIds.length > 0) {
    const activeSessionTokens = await QueueToken.find({
      sessionId: { $in: activeSessionIds },
      status: { $in: ACTIVE_TOKEN_STATUSES }
    })
      .select('sessionId tokenNumber status')
      .lean();

    for (const st of activeSessionTokens) {
      const key = st.sessionId.toString();
      if (!sessionTokensMap.has(key)) {
        sessionTokensMap.set(key, []);
      }
      sessionTokensMap.get(key).push(st);
    }
  }

  return tokens.map((token) => {
    const avgMinutes = token.clinicId?.averageServiceMinutes || 10;
    const sessionTokens = token.sessionId
      ? sessionTokensMap.get(token.sessionId._id.toString()) || []
      : [];
    const metrics = calculateTokenMetrics(token, sessionTokens, avgMinutes);

    return {
      ...token,
      ...metrics
    };
  });
}

export async function updateTokenStatus(ownerId, tokenId, nextStatus) {
  const token = await QueueToken.findById(tokenId);
  if (!token) {
    throw new AppError('Token not found.', 404, 'TOKEN_NOT_FOUND');
  }

  const clinic = await Clinic.findById(token.clinicId);
  if (!clinic || clinic.ownerId.toString() !== ownerId.toString()) {
    throw new AppError('You are not authorized to update this token.', 403, 'FORBIDDEN');
  }

  const allowed = ALLOWED_STAFF_TRANSITIONS[token.status] || [];
  if (!allowed.includes(nextStatus)) {
    throw new AppError(
      `Invalid token status transition from ${token.status} to ${nextStatus}.`,
      400,
      'INVALID_STATE_TRANSITION'
    );
  }

  const now = new Date();
  token.status = nextStatus;
  if (nextStatus === TOKEN_STATUS.SERVING) {
    token.startedAt = now;
  }
  if (
    [TOKEN_STATUS.COMPLETED, TOKEN_STATUS.SKIPPED, TOKEN_STATUS.CANCELLED].includes(nextStatus)
  ) {
    token.completedAt = now;
  }

  await token.save();

  const session = await QueueSession.findById(token.sessionId);
  if (session) {
    if (
      [TOKEN_STATUS.COMPLETED, TOKEN_STATUS.SKIPPED, TOKEN_STATUS.CANCELLED].includes(nextStatus) &&
      session.currentServingTokenId?.toString() === token._id.toString()
    ) {
      session.currentServingTokenId = null;
      await session.save();
    }
  }

  const publicSnapshot = await buildQueueSnapshot(token.sessionId, { includePatientNames: false });
  const specificEvent = EVENT_BY_STATUS[nextStatus];
  if (specificEvent) {
    emitQueueEvent(token.sessionId, token.clinicId, specificEvent, {
      tokenId: token._id,
      tokenNumber: token.tokenNumber,
      snapshot: publicSnapshot
    });
  }
  emitQueueEvent(token.sessionId, token.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return {
    token: token.toJSON(),
    snapshot: await buildQueueSnapshot(token.sessionId, { includePatientNames: true })
  };
}

export async function leaveQueue(patientId, tokenId) {
  const token = await QueueToken.findById(tokenId);
  if (!token) {
    throw new AppError('Token not found.', 404, 'TOKEN_NOT_FOUND');
  }

  if (token.patientId.toString() !== patientId.toString()) {
    throw new AppError('You can only leave your own queue token.', 403, 'FORBIDDEN');
  }

  if (![TOKEN_STATUS.WAITING, TOKEN_STATUS.CALLED].includes(token.status)) {
    throw new AppError(
      `Cannot leave a token with status ${token.status}.`,
      400,
      'INVALID_STATE_TRANSITION'
    );
  }

  token.status = TOKEN_STATUS.CANCELLED;
  token.completedAt = new Date();
  await token.save();

  const session = await QueueSession.findById(token.sessionId);
  if (session && session.currentServingTokenId?.toString() === token._id.toString()) {
    session.currentServingTokenId = null;
    await session.save();
  }

  const publicSnapshot = await buildQueueSnapshot(token.sessionId, { includePatientNames: false });
  emitQueueEvent(token.sessionId, token.clinicId, 'queue:updated', { snapshot: publicSnapshot });

  return token.toJSON();
}
