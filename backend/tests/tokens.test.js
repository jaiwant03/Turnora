import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { USER_ROLES } from '../src/models/User.js';
import { createAuthenticatedUser } from './helpers.js';

const app = createApp();

async function setupQueueWithThreePatients() {
  const owner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
  const clinicRes = await request(app).post('/api/clinics').set('Cookie', owner.cookie).send({
    name: 'Cedar Creek Clinic',
    description: 'Family medicine and walk-in clinic.',
    address: '88 Cedar Lane',
    contactNumber: '555-3300',
    averageServiceMinutes: 12
  });
  const clinic = clinicRes.body.data.clinic;

  const queueRes = await request(app)
    .post('/api/queues')
    .set('Cookie', owner.cookie)
    .send({ clinicId: clinic._id });
  const queue = queueRes.body.data.session;

  const p1 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });
  const p2 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });
  const p3 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

  const t1 = (
    await request(app).post('/api/queues/join').set('Cookie', p1.cookie).send({ sessionId: queue._id })
  ).body.data.token;
  const t2 = (
    await request(app).post('/api/queues/join').set('Cookie', p2.cookie).send({ sessionId: queue._id })
  ).body.data.token;
  const t3 = (
    await request(app).post('/api/queues/join').set('Cookie', p3.cookie).send({ sessionId: queue._id })
  ).body.data.token;

  return { owner, clinic, queue, p1, p2, p3, t1, t2, t3 };
}

describe('Tokens & Queue Lifecycle API', () => {
  it('calculates accurate position and estimated waiting time for patients', async () => {
    const { p3 } = await setupQueueWithThreePatients();

    const myRes = await request(app).get('/api/tokens/my').set('Cookie', p3.cookie);
    expect(myRes.status).toBe(200);
    expect(myRes.body.data.tokens).toHaveLength(1);
    expect(myRes.body.data.tokens[0].tokenNumber).toBe(3);
    expect(myRes.body.data.tokens[0].peopleAhead).toBe(2);
    expect(myRes.body.data.tokens[0].queuePosition).toBe(3);
    expect(myRes.body.data.tokens[0].estimatedWaitMinutes).toBe(24);
    expect(myRes.body.data.tokens[0].isEstimate).toBe(true);
  });

  it('transitions CALLED -> SERVING -> COMPLETED and prevents double-calling', async () => {
    const { owner, queue, t1, p3 } = await setupQueueWithThreePatients();

    const call1 = await request(app)
      .post(`/api/queues/${queue._id}/next`)
      .set('Cookie', owner.cookie);
    expect(call1.status).toBe(200);
    expect(call1.body.data.currentToken.tokenNumber).toBe(1);
    expect(call1.body.data.currentToken.status).toBe('CALLED');

    // Cannot call next while token #1 is CALLED
    const doubleCall = await request(app)
      .post(`/api/queues/${queue._id}/next`)
      .set('Cookie', owner.cookie);
    expect(doubleCall.status).toBe(409);

    const serveRes = await request(app)
      .patch(`/api/tokens/${t1._id}/status`)
      .set('Cookie', owner.cookie)
      .send({ status: 'SERVING' });
    expect(serveRes.status).toBe(200);
    expect(serveRes.body.data.token.status).toBe('SERVING');

    const completeRes = await request(app)
      .patch(`/api/tokens/${t1._id}/status`)
      .set('Cookie', owner.cookie)
      .send({ status: 'COMPLETED' });
    expect(completeRes.status).toBe(200);
    expect(completeRes.body.data.token.status).toBe('COMPLETED');

    // Now p3 should have only 1 person ahead (p2)
    const p3Tokens = await request(app).get('/api/tokens/my').set('Cookie', p3.cookie);
    expect(p3Tokens.body.data.tokens[0].peopleAhead).toBe(1);
    expect(p3Tokens.body.data.tokens[0].estimatedWaitMinutes).toBe(12);
  });

  it('supports skipping a called token and rejects invalid state transitions', async () => {
    const { owner, queue, t1, t2 } = await setupQueueWithThreePatients();

    // Cannot mark WAITING token directly as COMPLETED
    const invalid = await request(app)
      .patch(`/api/tokens/${t2._id}/status`)
      .set('Cookie', owner.cookie)
      .send({ status: 'COMPLETED' });
    expect(invalid.status).toBe(400);
    expect(invalid.body.code).toBe('INVALID_STATE_TRANSITION');

    await request(app).post(`/api/queues/${queue._id}/next`).set('Cookie', owner.cookie);

    const skipRes = await request(app)
      .patch(`/api/tokens/${t1._id}/status`)
      .set('Cookie', owner.cookie)
      .send({ status: 'SKIPPED' });
    expect(skipRes.status).toBe(200);
    expect(skipRes.body.data.token.status).toBe('SKIPPED');
  });

  it('allows a patient to leave their own queue token and blocks leaving another patient token', async () => {
    const { p1, p2, t1 } = await setupQueueWithThreePatients();

    const forbiddenLeave = await request(app)
      .post(`/api/tokens/${t1._id}/leave`)
      .set('Cookie', p2.cookie);
    expect(forbiddenLeave.status).toBe(403);

    const leaveRes = await request(app)
      .post(`/api/tokens/${t1._id}/leave`)
      .set('Cookie', p1.cookie);
    expect(leaveRes.status).toBe(200);
    expect(leaveRes.body.data.token.status).toBe('CANCELLED');
  });
});
