import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute() {
  const { isAuthenticated, isRestoring } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (isRestoring) {
    return <p className="py-12 text-center" role="status">Checking your session…</p>;
  }

  if (!isAuthenticated) {
    const from = { pathname, search, hash };
    return <Navigate to="/login" state={{ from }} replace />;
  }

  return <Outlet />;
}
