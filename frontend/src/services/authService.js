import { api } from './api';

export async function loginWithGoogle(payload) {
  const { data } = await api.post('/auth/google', payload);
  return data.data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/auth/me');
  return data.data.user;
}

export async function logoutUser() {
  const { data } = await api.post('/auth/logout');
  return data;
}
