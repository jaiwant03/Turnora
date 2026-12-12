import { Router } from 'express';
import {
  createClinic,
  deleteClinic,
  getClinicById,
  listClinics,
  updateClinic
} from '../controllers/clinicController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { USER_ROLES } from '../models/User.js';
import {
  clinicIdParamSchema,
  createClinicSchema,
  updateClinicSchema
} from '../validators/clinicValidators.js';

const router = Router();

router.use(authenticate);

router.get('/', listClinics);
router.get('/:id', validate(clinicIdParamSchema, 'params'), getClinicById);
router.post('/', requireRole(USER_ROLES.CLINIC_OWNER), validate(createClinicSchema), createClinic);
router.patch(
  '/:id',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(clinicIdParamSchema, 'params'),
  validate(updateClinicSchema),
  updateClinic
);
router.delete(
  '/:id',
  requireRole(USER_ROLES.CLINIC_OWNER),
  validate(clinicIdParamSchema, 'params'),
  deleteClinic
);

export default router;
