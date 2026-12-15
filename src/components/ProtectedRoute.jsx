import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { SessionSkeleton } from './Skeleton';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute() {
  const { isAuthenticated, isRestoring } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (isRestoring) {
    return <SessionSkeleton />;
  }

  if (!isAuthenticated) {
    const from = { pathname, search, hash };
    return <Navigate to="/login" state={{ from }} replace />;
  }

  return <Outlet />;
}
