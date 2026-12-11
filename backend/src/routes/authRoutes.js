import { Router } from 'express';
import { getCurrentUser, googleAuth, logout } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';
import { googleAuthSchema } from '../validators/authValidators.js';

const router = Router();

router.post('/google', authLimiter, validate(googleAuthSchema), googleAuth);
router.get('/me', authenticate, getCurrentUser);
router.post('/logout', logout);

export default router;
