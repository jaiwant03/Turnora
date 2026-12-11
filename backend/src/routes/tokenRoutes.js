import { Router } from 'express';
import { getMyTokens, leaveQueue, updateTokenStatus } from '../controllers/tokenController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { USER_ROLES } from '../models/User.js';
import { tokenIdParamSchema, updateTokenStatusSchema } from '../validators/tokenValidators.js';

const router = Router();

router.use(authenticate);

router.get('/my', requireRole(USER_ROLES.PATIENT), getMyTokens);
router.patch(
  '/:id/status',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(tokenIdParamSchema, 'params'),
  validate(updateTokenStatusSchema),
  updateTokenStatus
);
router.post(
  '/:id/leave',
  requireRole(USER_ROLES.PATIENT),
  validate(tokenIdParamSchema, 'params'),
  leaveQueue
);

export default router;
