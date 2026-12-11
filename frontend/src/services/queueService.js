import { api } from './api';

export async function createQueueSession(payload) {
  const { data } = await api.post('/queues', payload);
  return data.data;
}

export async function fetchClinicQueue(clinicId) {
  const { data } = await api.get(`/queues/clinic/${clinicId}`);
  return data.data;
}

export async function fetchQueueById(id) {
  const { data } = await api.get(`/queues/${id}`);
  return data.data;
}

export async function joinQueue(payload) {
  const { data } = await api.post('/queues/join', payload);
  return data.data;
}

export async function callNextPatient(queueId) {
  const { data } = await api.post(`/queues/${queueId}/next`);
  return data.data;
}

export async function pauseQueue(queueId) {
  const { data } = await api.post(`/queues/${queueId}/pause`);
  return data.data;
}

export async function resumeQueue(queueId) {
  const { data } = await api.post(`/queues/${queueId}/resume`);
  return data.data;
}

export async function closeQueue(queueId) {
  const { data } = await api.post(`/queues/${queueId}/close`);
  return data.data;
}
