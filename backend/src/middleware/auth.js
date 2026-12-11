import jwt from 'jsonwebtoken';
import { env, isAllowedOrigin } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const authenticate = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[env.COOKIE_NAME];
  if (!token) {
    throw new AppError('Authentication required. Please sign in.', 401, 'UNAUTHORIZED');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new AppError('Your session has expired. Please sign in again.', 401, 'SESSION_EXPIRED');
    }
    throw new AppError('Invalid authentication session.', 401, 'INVALID_SESSION');
  }

  const user = await User.findById(decoded.sub);
  if (!user) {
    throw new AppError('User account no longer exists.', 401, 'UNAUTHORIZED');
  }

  req.user = user;
  next();
});

export function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action.', 403, 'FORBIDDEN'));
    }
    return next();
  };
}

/**
 * Same-origin / allowlisted-origin check for state-changing requests
 * to defend against cross-site request forgery when using HTTP-only cookies.
 */
export function verifyOriginOnMutation(req, _res, next) {
  if (env.isTest || ['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const origin = req.headers.origin;
  if (origin && !isAllowedOrigin(origin)) {
    return next(new AppError('Cross-origin request blocked.', 403, 'CSRF_ORIGIN_MISMATCH'));
  }

  return next();
}
