import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';

const oauthClient = new OAuth2Client();

export async function verifyGoogleIdToken(idToken) {
  if (!env.GOOGLE_CLIENT_ID) {
    throw new AppError(
      'Google authentication is not configured on the server. Set GOOGLE_CLIENT_ID.',
      503,
      'OAUTH_NOT_CONFIGURED'
    );
  }

  let ticket;
  try {
    ticket = await oauthClient.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID
    });
  } catch {
    throw new AppError('Invalid or expired Google authentication token.', 401, 'INVALID_GOOGLE_TOKEN');
  }

  const payload = ticket.getPayload();
  if (!payload || !payload.sub || !payload.email || !payload.email_verified) {
    throw new AppError('Google account email could not be verified.', 401, 'UNVERIFIED_GOOGLE_ACCOUNT');
  }

  return {
    googleId: payload.sub,
    email: payload.email.toLowerCase(),
    name: payload.name || payload.email.split('@')[0],
    profileImage: payload.picture || ''
  };
}

export function issueSessionJwt(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role
    },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );
}

function issueOnboardingToken(googleProfile) {
  return jwt.sign(
    {
      type: 'onboarding',
      googleId: googleProfile.googleId,
      email: googleProfile.email,
      name: googleProfile.name,
      profileImage: googleProfile.profileImage
    },
    env.JWT_SECRET,
    { expiresIn: '15m' }
  );
}

function verifyOnboardingToken(token) {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    if (decoded.type !== 'onboarding' || !decoded.googleId || !decoded.email) {
      throw new Error('Invalid onboarding token');
    }
    return {
      googleId: decoded.googleId,
      email: decoded.email,
      name: decoded.name || '',
      profileImage: decoded.profileImage || ''
    };
  } catch {
    throw new AppError('Onboarding session expired. Please sign in with Google again.', 401, 'ONBOARDING_EXPIRED');
  }
}

export async function authenticateWithGoogle({ credential, onboardingToken, role, name }) {
  const googleProfile = credential
    ? await verifyGoogleIdToken(credential)
    : verifyOnboardingToken(onboardingToken);

  // Returning user: always use persisted user and role from MongoDB
  let user = await User.findOne({ googleId: googleProfile.googleId });

  if (user) {
    const sessionToken = issueSessionJwt(user);
    return {
      needsOnboarding: false,
      user,
      sessionToken
    };
  }

  // First-time user without role selection yet -> direct to onboarding
  if (!role) {
    return {
      needsOnboarding: true,
      onboardingToken: issueOnboardingToken(googleProfile),
      profile: {
        name: googleProfile.name,
        email: googleProfile.email,
        profileImage: googleProfile.profileImage
      }
    };
  }

  // Create new user with validated Google identity and chosen role
  user = await User.create({
    googleId: googleProfile.googleId,
    email: googleProfile.email,
    name: name?.trim() || googleProfile.name,
    profileImage: googleProfile.profileImage,
    role
  });

  const sessionToken = issueSessionJwt(user);
  return {
    needsOnboarding: false,
    user,
    sessionToken
  };
}
