import * as tokenService from '../services/tokenService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';

export const getMyTokens = asyncHandler(async (req, res) => {
  const tokens = await tokenService.getMyTokens(req.user._id);
  return sendSuccess(res, {
    message: 'Tokens retrieved successfully.',
    data: { tokens }
  });
});

export const updateTokenStatus = asyncHandler(async (req, res) => {
  const result = await tokenService.updateTokenStatus(
    req.user._id,
    req.params.id,
    req.body.status
  );
  return sendSuccess(res, {
    message: `Token status updated to ${req.body.status}.`,
    data: result
  });
});

export const leaveQueue = asyncHandler(async (req, res) => {
  const token = await tokenService.leaveQueue(req.user._id, req.params.id);
  return sendSuccess(res, {
    message: 'You have left the queue.',
    data: { token }
  });
});
