import { api } from './api';

export async function fetchClinics(params = {}) {
  const { data } = await api.get('/clinics', { params });
  return data.data.clinics;
}

export async function fetchClinicById(id) {
  const { data } = await api.get(`/clinics/${id}`);
  return data.data.clinic;
}

export async function createClinic(payload) {
  const { data } = await api.post('/clinics', payload);
  return data.data.clinic;
}

export async function updateClinic(id, payload) {
  const { data } = await api.patch(`/clinics/${id}`, payload);
  return data.data.clinic;
}

export async function deleteClinic(id) {
  const { data } = await api.delete(`/clinics/${id}`);
  return data.data;
}
