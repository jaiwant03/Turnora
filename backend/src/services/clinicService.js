import { Clinic } from '../models/Clinic.js';
import { QUEUE_STATUS, QueueSession } from '../models/QueueSession.js';
import { QueueToken, TOKEN_STATUS } from '../models/QueueToken.js';
import { AppError } from '../utils/AppError.js';

export async function listClinics({ search = '', includeInactive = false } = {}) {
  const filter = includeInactive ? {} : { isActive: true };
  if (search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { description: regex }, { address: regex }];
  }

  const clinics = await Clinic.find(filter).sort({ name: 1 }).lean();

  const clinicIds = clinics.map((c) => c._id);
  const activeSessions = await QueueSession.find({
    clinicId: { $in: clinicIds },
    status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
  }).lean();

  const sessionByClinic = new Map(activeSessions.map((s) => [s.clinicId.toString(), s]));
  const sessionIds = activeSessions.map((s) => s._id);

  const waitingCounts = sessionIds.length
    ? await QueueToken.aggregate([
        { $match: { sessionId: { $in: sessionIds }, status: TOKEN_STATUS.WAITING } },
        { $group: { _id: '$sessionId', count: { $sum: 1 } } }
      ])
    : [];

  const countBySession = new Map(waitingCounts.map((w) => [w._id.toString(), w.count]));

  return clinics.map((clinic) => {
    const session = sessionByClinic.get(clinic._id.toString()) || null;
    const waitingCount = session ? countBySession.get(session._id.toString()) || 0 : 0;
    return {
      ...clinic,
      activeQueue: session
        ? {
            _id: session._id,
            status: session.status,
            sessionDate: session.sessionDate,
            waitingCount,
            estimatedWaitMinutes: waitingCount * clinic.averageServiceMinutes
          }
        : null
    };
  });
}

export async function listClinicsByOwner(ownerId) {
  return Clinic.find({ ownerId }).sort({ createdAt: -1 }).lean();
}

export async function getClinicById(clinicId) {
  const clinic = await Clinic.findById(clinicId).lean();
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }

  const activeSession = await QueueSession.findOne({
    clinicId: clinic._id,
    status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
  }).lean();

  let activeQueue = null;
  if (activeSession) {
    const waitingCount = await QueueToken.countDocuments({
      sessionId: activeSession._id,
      status: TOKEN_STATUS.WAITING
    });
    activeQueue = {
      _id: activeSession._id,
      status: activeSession.status,
      sessionDate: activeSession.sessionDate,
      waitingCount,
      estimatedWaitMinutes: waitingCount * clinic.averageServiceMinutes
    };
  }

  return {
    ...clinic,
    activeQueue
  };
}

export async function createClinic(ownerId, data) {
  const existing = await Clinic.findOne({
    ownerId,
    name: { $regex: new RegExp(`^${data.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }
  });
  if (existing) {
    throw new AppError('You already have a clinic registered with this name.', 409, 'DUPLICATE_CLINIC');
  }

  return Clinic.create({
    ...data,
    ownerId
  });
}

export async function updateClinic(clinicId, ownerId, data) {
  const clinic = await Clinic.findById(clinicId);
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }

  if (clinic.ownerId.toString() !== ownerId.toString()) {
    throw new AppError('You are not authorized to update this clinic.', 403, 'FORBIDDEN');
  }

  Object.assign(clinic, data);
  await clinic.save();
  return clinic;
}

export async function deleteClinic(clinicId, ownerId) {
  const clinic = await Clinic.findById(clinicId);
  if (!clinic) {
    throw new AppError('Clinic not found.', 404, 'CLINIC_NOT_FOUND');
  }

  if (clinic.ownerId.toString() !== ownerId.toString()) {
    throw new AppError('You are not authorized to delete this clinic.', 403, 'FORBIDDEN');
  }

  const activeSession = await QueueSession.findOne({
    clinicId: clinic._id,
    status: { $in: [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED] }
  });
  if (activeSession) {
    throw new AppError(
      'Close the active queue session before deleting this clinic.',
      409,
      'ACTIVE_QUEUE_EXISTS'
    );
  }

  await QueueToken.deleteMany({ clinicId: clinic._id });
  await QueueSession.deleteMany({ clinicId: clinic._id });
  await clinic.deleteOne();

  return { deletedId: clinic._id };
}
