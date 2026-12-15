import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { installAuthInterceptors } from '../services/api/authInterceptors';
import { getCurrentUser } from '../services/api/authService';
import { readSessionTokens, saveSessionTokens } from '../utils/authStorage';

const AuthContext = createContext(null);

// A new ID prevents requests from an old login from retrying under a new one.
function createSession({ accessToken, refreshToken }) {
  return { id: Symbol(), tokens: { accessToken, refreshToken }, refreshing: null };
}

export function AuthProvider({ children }) {
  const sessionRef = useRef(null);
  const [user, setUser] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const isAuthenticated = user !== null;

  function setSession(nextSession) {
    sessionRef.current = nextSession ? createSession(nextSession) : null;
    saveSessionTokens(nextSession);
    setUser(nextSession?.user ?? null);
  }

  function logout() {
    setSession(null);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const removeInterceptors = installAuthInterceptors(sessionRef, logout);

    async function restoreSession() {
      const tokens = readSessionTokens();
      if (!tokens) {
        setIsRestoring(false);
        return;
      }

      const session = createSession(tokens);
      sessionRef.current = session;
      try {
        const profile = await getCurrentUser({ signal });
        if (sessionRef.current === session) setUser(profile);
      } catch {
        // The interceptor clears rejected tokens. Keep them on network failures.
        if (sessionRef.current === session) sessionRef.current = null;
      } finally {
        if (!signal.aborted) setIsRestoring(false);
      }
    }

    restoreSession();
    return () => {
      controller.abort();
      removeInterceptors();
      sessionRef.current = null;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isRestoring, setSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (auth === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return auth;
}
