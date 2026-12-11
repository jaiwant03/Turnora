import * as queueService from '../services/queueService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';

export const createQueue = asyncHandler(async (req, res) => {
  const snapshot = await queueService.createQueueSession(req.user._id, req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Queue session opened successfully.',
    data: snapshot
  });
});

export const getClinicQueue = asyncHandler(async (req, res) => {
  const snapshot = await queueService.getClinicQueue(req.params.clinicId, req.user);
  return sendSuccess(res, {
    message: snapshot ? 'Queue session retrieved.' : 'No queue session found for this clinic.',
    data: snapshot
  });
});

export const getQueueById = asyncHandler(async (req, res) => {
  const snapshot = await queueService.getQueueById(req.params.id, req.user);
  return sendSuccess(res, {
    message: 'Queue session retrieved.',
    data: snapshot
  });
});

export const joinQueue = asyncHandler(async (req, res) => {
  const result = await queueService.joinQueue(req.user._id, req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: `Joined queue with token #${result.token.tokenNumber}.`,
    data: result
  });
});

export const callNextPatient = asyncHandler(async (req, res) => {
  const snapshot = await queueService.callNextPatient(req.user._id, req.params.id);
  return sendSuccess(res, {
    message: 'Next patient called.',
    data: snapshot
  });
});

export const pauseQueue = asyncHandler(async (req, res) => {
  const snapshot = await queueService.pauseQueue(req.user._id, req.params.id);
  return sendSuccess(res, {
    message: 'Queue session paused.',
    data: snapshot
  });
});

export const resumeQueue = asyncHandler(async (req, res) => {
  const snapshot = await queueService.resumeQueue(req.user._id, req.params.id);
  return sendSuccess(res, {
    message: 'Queue session resumed.',
    data: snapshot
  });
});

export const closeQueue = asyncHandler(async (req, res) => {
  const snapshot = await queueService.closeQueue(req.user._id, req.params.id);
  return sendSuccess(res, {
    message: 'Queue session closed.',
    data: snapshot
  });
});
