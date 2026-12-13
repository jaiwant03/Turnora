import { env } from '../config/env.js';
import { authenticateWithGoogle } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';

function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  };
}

export const googleAuth = asyncHandler(async (req, res) => {
  const result = await authenticateWithGoogle(req.body);

  if (result.needsOnboarding) {
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Onboarding required to complete registration.',
      data: {
        needsOnboarding: true,
        onboardingToken: result.onboardingToken,
        profile: result.profile
      }
    });
  }

  res.cookie(env.COOKIE_NAME, result.sessionToken, getSessionCookieOptions());

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Authenticated successfully.',
    data: {
      needsOnboarding: false,
      user: result.user
    }
  });
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Session active.',
    data: {
      user: req.user
    }
  });
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    path: '/'
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Signed out successfully.',
    data: null
  });
});
