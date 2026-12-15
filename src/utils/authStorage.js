const SESSION_KEY = 'vela.auth';

// Only persist demo tokens for the current tab. Fetch the profile on reload.
export function readSessionTokens() {
  try {
    const tokens = JSON.parse(sessionStorage.getItem(SESSION_KEY));
    if (typeof tokens?.accessToken !== 'string' || !tokens.accessToken.trim()) return null;
    if (typeof tokens.refreshToken !== 'string' || !tokens.refreshToken.trim()) return null;
    return tokens;
  } catch {
    return null;
  }
}

export function saveSessionTokens(session) {
  try {
    if (!session) {
      sessionStorage.removeItem(SESSION_KEY);
      return;
    }
    const { accessToken, refreshToken } = session;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ accessToken, refreshToken }));
  } catch {
    // Sign-in can still work in memory if the browser blocks storage.
  }
}
