import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { USER_ROLES } from '../src/models/User.js';
import { createAuthenticatedUser } from './helpers.js';

const app = createApp();

async function setupClinicAndQueue() {
  const owner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
  const clinicRes = await request(app).post('/api/clinics').set('Cookie', owner.cookie).send({
    name: 'Metro Health Clinic',
    description: 'General consultations and acute walk-in care.',
    address: '55 Metro Plaza',
    contactNumber: '555-7700',
    averageServiceMinutes: 10
  });
  const clinic = clinicRes.body.data.clinic;

  const queueRes = await request(app)
    .post('/api/queues')
    .set('Cookie', owner.cookie)
    .send({ clinicId: clinic._id });

  return { owner, clinic, queue: queueRes.body.data.session };
}

describe('Queues API', () => {
  it('allocates unique sequential tokens and prevents duplicate active joins', async () => {
    const { clinic, queue } = await setupClinicAndQueue();
    const p1 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });
    const p2 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    const join1 = await request(app)
      .post('/api/queues/join')
      .set('Cookie', p1.cookie)
      .send({ clinicId: clinic._id });

    expect(join1.status).toBe(201);
    expect(join1.body.data.token.tokenNumber).toBe(1);

    const dupJoin = await request(app)
      .post('/api/queues/join')
      .set('Cookie', p1.cookie)
      .send({ sessionId: queue._id });

    expect(dupJoin.status).toBe(409);
    expect(dupJoin.body.code).toBe('ALREADY_IN_QUEUE');

    const join2 = await request(app)
      .post('/api/queues/join')
      .set('Cookie', p2.cookie)
      .send({ sessionId: queue._id });

    expect(join2.status).toBe(201);
    expect(join2.body.data.token.tokenNumber).toBe(2);
  });

  it('handles concurrent queue joins without duplicate token numbers', async () => {
    const { queue } = await setupClinicAndQueue();
    const patients = await Promise.all(
      Array.from({ length: 5 }, () => createAuthenticatedUser({ role: USER_ROLES.PATIENT }))
    );

    const results = await Promise.all(
      patients.map((p) =>
        request(app)
          .post('/api/queues/join')
          .set('Cookie', p.cookie)
          .send({ sessionId: queue._id })
      )
    );

    for (const res of results) {
      expect(res.status).toBe(201);
    }

    const tokenNumbers = results.map((r) => r.body.data.token.tokenNumber).sort((a, b) => a - b);
    expect(tokenNumbers).toEqual([1, 2, 3, 4, 5]);
  });

  it('supports pause, resume, close, and blocks advancing when paused or closed', async () => {
    const { owner, queue } = await setupClinicAndQueue();
    const patient = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    await request(app)
      .post('/api/queues/join')
      .set('Cookie', patient.cookie)
      .send({ sessionId: queue._id });

    const pauseRes = await request(app)
      .post(`/api/queues/${queue._id}/pause`)
      .set('Cookie', owner.cookie);
    expect(pauseRes.status).toBe(200);
    expect(pauseRes.body.data.session.status).toBe('PAUSED');

    const nextWhilePaused = await request(app)
      .post(`/api/queues/${queue._id}/next`)
      .set('Cookie', owner.cookie);
    expect(nextWhilePaused.status).toBe(400);
    expect(nextWhilePaused.body.code).toBe('QUEUE_PAUSED');

    const resumeRes = await request(app)
      .post(`/api/queues/${queue._id}/resume`)
      .set('Cookie', owner.cookie);
    expect(resumeRes.status).toBe(200);
    expect(resumeRes.body.data.session.status).toBe('OPEN');

    const closeRes = await request(app)
      .post(`/api/queues/${queue._id}/close`)
      .set('Cookie', owner.cookie);
    expect(closeRes.status).toBe(200);
    expect(closeRes.body.data.session.status).toBe('CLOSED');

    const p2 = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });
    const joinClosed = await request(app)
      .post('/api/queues/join')
      .set('Cookie', p2.cookie)
      .send({ sessionId: queue._id });
    expect(joinClosed.status).toBe(400);
    expect(joinClosed.body.code).toBe('QUEUE_CLOSED');
  });

  it('rejects unauthorized queue modifications by other clinic owners or patients', async () => {
    const { queue } = await setupClinicAndQueue();
    const otherOwner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
    const patient = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    const resOwner = await request(app)
      .post(`/api/queues/${queue._id}/pause`)
      .set('Cookie', otherOwner.cookie);
    expect(resOwner.status).toBe(403);

    const resPatient = await request(app)
      .post(`/api/queues/${queue._id}/next`)
      .set('Cookie', patient.cookie);
    expect(resPatient.status).toBe(403);
  });
});
