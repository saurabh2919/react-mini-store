import { apiClient, protectedClient } from './apiClient';
import { ApiError } from './apiError';

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function readUser(data) {
  if (!Number.isInteger(data?.id) || !isNonEmptyString(data.username)) {
    throw new ApiError('Invalid user response.', { code: 'INVALID_RESPONSE' });
  }

  const { id, username, firstName, lastName, email, image } = data;
  return { id, username, firstName, lastName, email, image };
}

function readTokens(data) {
  if (!isNonEmptyString(data?.accessToken) || !isNonEmptyString(data?.refreshToken)) {
    throw new ApiError('Invalid session response.', { code: 'INVALID_RESPONSE' });
  }

  return { accessToken: data.accessToken, refreshToken: data.refreshToken };
}

export async function loginUser({ username, password }, { signal } = {}) {
  const { data } = await apiClient.post('/auth/login', { username, password }, { signal });
  return { user: readUser(data), ...readTokens(data) };
}

export async function getCurrentUser({ signal } = {}) {
  const { data } = await protectedClient.get('/auth/me', { signal });
  return readUser(data);
}

export async function refreshSession(refreshToken, { signal } = {}) {
  const { data } = await apiClient.post('/auth/refresh', { refreshToken }, { signal });
  return readTokens(data);
}
