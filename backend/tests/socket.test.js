import http from 'http';
import { io as ioc } from 'socket.io-client';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { USER_ROLES } from '../src/models/User.js';
import { initQueueSocket } from '../src/sockets/queueSocket.js';
import { createAuthenticatedUser } from './helpers.js';

describe('Socket.IO Real-Time Queue Events & Authorization', () => {
  let httpServer;
  let baseUrl;

  beforeAll(async () => {
    const app = createApp();
    httpServer = http.createServer(app);
    initQueueSocket(httpServer);
    await new Promise((resolve) => httpServer.listen(0, resolve));
    const { port } = httpServer.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  afterAll(async () => {
    await new Promise((resolve) => httpServer.close(resolve));
  });

  it('rejects unauthenticated socket connections', async () => {
    const client = ioc(baseUrl, {
      transports: ['websocket'],
      autoConnect: true
    });

    const err = await new Promise((resolve) => {
      client.on('connect_error', (e) => resolve(e));
    });

    expect(err).toBeTruthy();
    expect(err.message).toMatch(/Authentication required/i);
    client.close();
  });

  it('delivers token:called to authorized patient and blocks unauthorized staff room subscription', async () => {
    const owner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
    const otherOwner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
    const patient = await createAuthenticatedUser({ role: USER_ROLES.PATIENT });

    const clinicRes = await request(baseUrl)
      .post('/api/clinics')
      .set('Cookie', owner.cookie)
      .send({
        name: 'Realtime Clinic',
        description: 'Testing real-time socket room broadcasts.',
        address: '10 Socket Way',
        contactNumber: '555-9090',
        averageServiceMinutes: 10
      });
    const clinicId = clinicRes.body.data.clinic._id;

    const queueRes = await request(baseUrl)
      .post('/api/queues')
      .set('Cookie', owner.cookie)
      .send({ clinicId });
    const sessionId = queueRes.body.data.session._id;

    await request(baseUrl)
      .post('/api/queues/join')
      .set('Cookie', patient.cookie)
      .send({ sessionId });

    const patientSocket = ioc(baseUrl, {
      transports: ['websocket'],
      extraHeaders: { cookie: patient.cookie }
    });

    await new Promise((resolve) => patientSocket.on('connect', resolve));

    // Patient cannot subscribe to clinic staff room
    const staffSubResult = await new Promise((resolve) => {
      patientSocket.emit('clinic:subscribe', { clinicId }, resolve);
    });
    expect(staffSubResult.ok).toBe(false);

    // Other clinic owner cannot subscribe to this clinic's staff room
    const otherOwnerSocket = ioc(baseUrl, {
      transports: ['websocket'],
      extraHeaders: { cookie: otherOwner.cookie }
    });
    await new Promise((resolve) => otherOwnerSocket.on('connect', resolve));
    const otherStaffSub = await new Promise((resolve) => {
      otherOwnerSocket.emit('clinic:subscribe', { clinicId }, resolve);
    });
    expect(otherStaffSub.ok).toBe(false);
    otherOwnerSocket.close();

    // Patient subscribes to authorized queue session room
    const queueSubResult = await new Promise((resolve) => {
      patientSocket.emit('queue:subscribe', { sessionId }, resolve);
    });
    expect(queueSubResult.ok).toBe(true);

    // Listen for token:called when owner calls next patient
    const calledEventPromise = new Promise((resolve) => {
      patientSocket.once('token:called', resolve);
    });

    const callRes = await request(baseUrl)
      .post(`/api/queues/${sessionId}/next`)
      .set('Cookie', owner.cookie);
    expect(callRes.status).toBe(200);

    const calledPayload = await calledEventPromise;
    expect(calledPayload.tokenNumber).toBe(1);
    expect(calledPayload.sessionId).toBe(sessionId);

    patientSocket.close();
  });
});
