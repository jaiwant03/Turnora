import * as clinicService from '../services/clinicService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/response.js';

export const listClinics = asyncHandler(async (req, res) => {
  const search = typeof req.query.search === 'string' ? req.query.search : '';
  const mine = req.query.mine === 'true';

  if (mine && req.user) {
    const clinics = await clinicService.listClinicsByOwner(req.user._id);
    return sendSuccess(res, {
      message: 'Clinics retrieved successfully.',
      data: { clinics }
    });
  }

  const clinics = await clinicService.listClinics({ search });
  return sendSuccess(res, {
    message: 'Clinics retrieved successfully.',
    data: { clinics }
  });
});

export const getClinicById = asyncHandler(async (req, res) => {
  const clinic = await clinicService.getClinicById(req.params.id);
  return sendSuccess(res, {
    message: 'Clinic retrieved successfully.',
    data: { clinic }
  });
});

export const createClinic = asyncHandler(async (req, res) => {
  const clinic = await clinicService.createClinic(req.user._id, req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Clinic registered successfully.',
    data: { clinic }
  });
});

export const updateClinic = asyncHandler(async (req, res) => {
  const clinic = await clinicService.updateClinic(req.params.id, req.user._id, req.body);
  return sendSuccess(res, {
    message: 'Clinic updated successfully.',
    data: { clinic }
  });
});

export const deleteClinic = asyncHandler(async (req, res) => {
  const result = await clinicService.deleteClinic(req.params.id, req.user._id);
  return sendSuccess(res, {
    message: 'Clinic deleted successfully.',
    data: result
  });
});
