import { Navigate, useLocation } from 'react-router-dom';
import { type ReactNode } from 'react';
import { useAuth } from '../../context/auth-context';
import { RouteFallback } from '../feedback/RouteFallback';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Gates a route behind an authenticated session.
 *
 * Waits for the initial session restore before deciding, otherwise a signed-in
 * user reloading the page would be redirected to /login in the moment before
 * their session is read back.
 *
 * The attempted path is passed along in location state so the login page can
 * return the user where they were going instead of dumping them on the home
 * page. `replace` keeps the guarded URL out of history, so the back button does
 * not bounce between the login screen and a page they cannot reach.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <RouteFallback />;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
