import { api } from './api';

export async function fetchMyTokens() {
  const { data } = await api.get('/tokens/my');
  return data.data.tokens;
}

export async function updateTokenStatus(tokenId, status) {
  const { data } = await api.patch(`/tokens/${tokenId}/status`, { status });
  return data.data;
}

export async function leaveQueue(tokenId) {
  const { data } = await api.post(`/tokens/${tokenId}/leave`);
  return data.data.token;
}
