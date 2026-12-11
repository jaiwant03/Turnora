import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { USER_ROLES } from '../src/models/User.js';
import { createAuthenticatedUser } from './helpers.js';

const app = createApp();

describe('Clinics API', () => {
  it('allows a clinic owner to register and update their clinic', async () => {
    const owner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });

    const createRes = await request(app)
      .post('/api/clinics')
      .set('Cookie', owner.cookie)
      .send({
        name: 'Harborview Care Clinic',
        description: 'Walk-in primary care and general consultations.',
        address: '240 Harbor Blvd, Suite 3',
        contactNumber: '+1-555-204-8899',
        averageServiceMinutes: 12
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.data.clinic.name).toBe('Harborview Care Clinic');
    expect(createRes.body.data.clinic.averageServiceMinutes).toBe(12);

    const clinicId = createRes.body.data.clinic._id;

    const patchRes = await request(app)
      .patch(`/api/clinics/${clinicId}`)
      .set('Cookie', owner.cookie)
      .send({ averageServiceMinutes: 15 });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.clinic.averageServiceMinutes).toBe(15);
  });

  it('rejects duplicate clinic name for the same owner and invalid clinic payloads', async () => {
    const owner = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });

    const invalidRes = await request(app)
      .post('/api/clinics')
      .set('Cookie', owner.cookie)
      .send({
        name: 'A',
        description: 'Short',
        address: '12',
        contactNumber: '123',
        averageServiceMinutes: 0
      });

    expect(invalidRes.status).toBe(400);

    await request(app).post('/api/clinics').set('Cookie', owner.cookie).send({
      name: 'Sunrise Clinic',
      description: 'Daily walk-in consultations for families.',
      address: '100 Sunrise Ave',
      contactNumber: '555-1234',
      averageServiceMinutes: 10
    });

    const dupRes = await request(app).post('/api/clinics').set('Cookie', owner.cookie).send({
      name: 'Sunrise Clinic',
      description: 'Duplicate clinic attempt.',
      address: '100 Sunrise Ave',
      contactNumber: '555-1234',
      averageServiceMinutes: 10
    });

    expect(dupRes.status).toBe(409);
  });

  it('prevents another clinic owner from modifying a clinic they do not own', async () => {
    const owner1 = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });
    const owner2 = await createAuthenticatedUser({ role: USER_ROLES.CLINIC_OWNER });

    const createRes = await request(app).post('/api/clinics').set('Cookie', owner1.cookie).send({
      name: 'Owner 1 Clinic',
      description: 'Dedicated clinic owned by first owner.',
      address: '11 First Street',
      contactNumber: '555-0011',
      averageServiceMinutes: 10
    });

    const clinicId = createRes.body.data.clinic._id;

    const patchRes = await request(app)
      .patch(`/api/clinics/${clinicId}`)
      .set('Cookie', owner2.cookie)
      .send({ name: 'Hijacked Name' });

    expect(patchRes.status).toBe(403);
  });
});
