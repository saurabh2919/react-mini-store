import { useToast } from '../context/ToastContext';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { SessionSkeleton } from '../components/Skeleton';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api/authService';
import './LoginPage.css';

export function LoginPage() {
  const notify = useToast();
  const { isAuthenticated, isRestoring, setSession } = useAuth();
  const { state } = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const pendingLogin = useRef(null);

  useEffect(() => {
    // Leaving the form cancels the request before it can change the session.
    return () => pendingLogin.current?.abort();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pendingLogin.current) return;

    if (!username.trim()) {
      setErrorMessage('Enter your username.');
      return;
    }

    const controller = new AbortController();
    pendingLogin.current = controller;
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      const credentials = { username: username.trim(), password };
      const session = await loginUser(credentials, { signal: controller.signal });
      if (controller.signal.aborted) return;
      setPassword('');
      setSession(session);
      notify('You’re signed in.');
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error.status === 400 || error.status === 401) {
        setErrorMessage('Incorrect username or password. Please try again.');
      } else {
        setErrorMessage('Unable to sign in. Check your connection and try again.');
      }
    } finally {
      pendingLogin.current = null;
      if (!controller.signal.aborted) setIsSubmitting(false);
    }
  }

  if (isRestoring) {
    return <SessionSkeleton />;
  }

  if (isAuthenticated) {
    return <Navigate to={state?.from ?? '/products'} replace />;
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <h1 className="page-title mb-2">Sign in to Vela</h1>
        <p>Use a DummyJSON demo account for this practice store.</p>

        <form className="store-form" onSubmit={handleSubmit} onChange={() => setErrorMessage('')}>
          <div>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              disabled={isSubmitting}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <div className="login-password">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                disabled={isSubmitting}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {errorMessage && <p role="alert">{errorMessage}</p>}
          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </section>
  );
}
