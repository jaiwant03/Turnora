import { User, USER_ROLES } from '../src/models/User.js';
import { issueSessionJwt } from '../src/services/authService.js';

export async function createAuthenticatedUser({
  name = 'Test User',
  email = `user-${Date.now()}-${Math.random()}@example.com`,
  googleId = `google-${Date.now()}-${Math.random()}`,
  role = USER_ROLES.PATIENT
} = {}) {
  const user = await User.create({
    name,
    email,
    googleId,
    role
  });
  const token = issueSessionJwt(user);
  const cookie = `turnora_session=${token}`;
  return { user, token, cookie };
}
