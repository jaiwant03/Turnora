import { OAuth2Client } from 'google-auth-library';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/app.js';
import { USER_ROLES } from '../src/models/User.js';
import { createAuthenticatedUser } from './helpers.js';

const app = createApp();

describe('Authentication & Authorization API', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /api/health returns healthy status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
  });

  it('rejects unauthenticated access to protected routes', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('verifies valid Google ID token, handles onboarding, and sets HTTP-only cookie', async () => {
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValue({
      getPayload: () => ({
        sub: 'google-sub-12345',
        email: 'patient.one@example.com',
        email_verified: true,
        name: 'Patient One',
        picture: 'https://example.com/avatar.png'
      })
    });

    // Step 1: First-time login without role returns onboarding requirement
    const step1 = await request(app)
      .post('/api/auth/google')
      .send({ credential: 'valid-google-id-token-string' });

    expect(step1.status).toBe(200);
    expect(step1.body.data.needsOnboarding).toBe(true);
    expect(step1.body.data.onboardingToken).toBeTruthy();

    // Step 2: Complete onboarding with role selection
    const step2 = await request(app)
      .post('/api/auth/google')
      .send({
        onboardingToken: step1.body.data.onboardingToken,
        role: USER_ROLES.PATIENT,
        name: 'Patient One'
      });

    expect(step2.status).toBe(200);
    expect(step2.body.data.needsOnboarding).toBe(false);
    expect(step2.body.data.user.role).toBe(USER_ROLES.PATIENT);
    expect(step2.body.data.user.googleId).toBe('google-sub-12345');

    const cookies = step2.headers['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies[0]).toContain('turnora_session=');
    expect(cookies[0]).toContain('HttpOnly');

    // Step 3: Returning user login ignores any frontend role override
    const returning = await request(app)
      .post('/api/auth/google')
      .send({
        credential: 'valid-google-id-token-string',
        role: USER_ROLES.CLINIC_OWNER
      });

    expect(returning.status).toBe(200);
    expect(returning.body.data.user.role).toBe(USER_ROLES.PATIENT);
  });

  it('rejects invalid Google ID token with 401', async () => {
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockRejectedValue(
      new Error('Wrong number of segments in token')
    );

    const res = await request(app)
      .post('/api/auth/google')
      .send({ credential: 'invalid-google-token-value' });

    expect(res.status).toBe(401);
    expect(res.body.code).toBe('INVALID_GOOGLE_TOKEN');
  });

  it('enforces role-based access control (patient cannot register a clinic)', async () => {
    const patient = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    const res = await request(app)
      .post('/api/clinics')
      .set('Cookie', patient.cookie)
      .send({
        name: 'Unauthorized Clinic',
        description: 'Attempting clinic creation as patient',
        address: '100 Main St',
        contactNumber: '555-0100',
        averageServiceMinutes: 10
      });

    expect(res.status).toBe(403);
    expect(res.body.code).toBe('FORBIDDEN');
  });

  it('logs out and clears session cookie', async () => {
    const patient = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    const meRes = await request(app).get('/api/auth/me').set('Cookie', patient.cookie);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.email).toBe(patient.user.email);

    const logoutRes = await request(app).post('/api/auth/logout').set('Cookie', patient.cookie);
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.headers['set-cookie'][0]).toContain('turnora_session=;');
  });
});
