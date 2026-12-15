import { protectedClient } from './apiClient';
import { normalizeApiError } from './apiError';
import { refreshSession } from './authService';
import { saveSessionTokens } from '../../utils/authStorage';

export function installAuthInterceptors(sessionRef, onExpired) {
  function isCurrent(session) {
    return sessionRef.current === session;
  }

  async function renew(session) {
    try {
      const tokens = await refreshSession(session.tokens.refreshToken);
      if (isCurrent(session)) {
        session.tokens = tokens;
        saveSessionTokens(tokens);
      }
    } catch (error) {
      if (isCurrent(session) && [400, 401, 403].includes(error.status)) {
        onExpired();
      }
      throw error;
    } finally {
      session.refreshing = null;
    }
  }

  const requestId = protectedClient.interceptors.request.use((config) => {
    const session = sessionRef.current;
    if (session) {
      config.headers.Authorization = `Bearer ${session.tokens.accessToken}`;
      config.sessionId = session.id;
    }
    return config;
  }, undefined, { synchronous: true });

  async function retryUnauthorized(error) {
    const { config, response } = error;
    const session = sessionRef.current;
    const rejectedToken = response?.status === 401 ||
      (response?.status === 403 && config?.url === '/auth/me');
    if (!rejectedToken || !session || config?.sessionId !== session.id || config.signal?.aborted) {
      throw normalizeApiError(error);
    }

    if (config.retried) {
      onExpired();
      throw normalizeApiError(error);
    }

    // Another request may already have replaced the rejected access token.
    if (config.headers.Authorization === `Bearer ${session.tokens.accessToken}`) {
      session.refreshing ??= renew(session);
      await session.refreshing;
    }

    if (!isCurrent(session) || config.signal?.aborted) throw normalizeApiError(error);
    config.retried = true;
    return protectedClient.request(config);
  }

  const responseId = protectedClient.interceptors.response.use(undefined, retryUnauthorized);
  return () => {
    protectedClient.interceptors.request.eject(requestId);
    protectedClient.interceptors.response.eject(responseId);
  };
}
