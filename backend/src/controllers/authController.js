import { env } from '../config/env.js';
import { authenticateWithGoogle } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';

function getSessionCookieOptions(req) {
  const isHttps =
    env.isProd || req?.secure || req?.headers?.['x-forwarded-proto'] === 'https';
  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? 'none' : 'lax',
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

  res.cookie(env.COOKIE_NAME, result.sessionToken, getSessionCookieOptions(req));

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

export const logout = asyncHandler(async (req, res) => {
  const opts = getSessionCookieOptions(req);
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    path: opts.path
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Signed out successfully.',
    data: null
  });
});
