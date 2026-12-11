import { Router } from 'express';
import {
  callNextPatient,
  closeQueue,
  createQueue,
  getClinicQueue,
  getQueueById,
  joinQueue,
  pauseQueue,
  resumeQueue
} from '../controllers/queueController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { USER_ROLES } from '../models/User.js';
import {
  clinicIdQueueParamSchema,
  createQueueSchema,
  joinQueueSchema,
  queueIdParamSchema
} from '../validators/queueValidators.js';

const router = Router();

router.use(authenticate);

router.post('/', requireRole(USER_ROLES.CLINIC_OWNER), validate(createQueueSchema), createQueue);
router.post('/join', requireRole(USER_ROLES.PATIENT), validate(joinQueueSchema), joinQueue);
router.get('/clinic/:clinicId', validate(clinicIdQueueParamSchema, 'params'), getClinicQueue);
router.get('/:id', validate(queueIdParamSchema, 'params'), getQueueById);
router.post(
  '/:id/next',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(queueIdParamSchema, 'params'),
  callNextPatient
);
router.post(
  '/:id/pause',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(queueIdParamSchema, 'params'),
  pauseQueue
);
router.post(
  '/:id/resume',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(queueIdParamSchema, 'params'),
  resumeQueue
);
router.post(
  '/:id/close',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(queueIdParamSchema, 'params'),
  closeQueue
);

export default router;
