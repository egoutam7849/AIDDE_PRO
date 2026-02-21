import { Navigate, useLocation } from 'react-router-dom';

/**
 * Protects routes by role. Expects role 'admin' or 'customer'.
 * Redirects to /login if not authenticated, or to correct dashboard if wrong role.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const location = useLocation();
  const storedRole = localStorage.getItem('retail_ai_role');
  const isAuthenticated = !!storedRole;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const roleLower = (storedRole || '').toLowerCase();
  const required = (requiredRole || '').toLowerCase();

  if (required && roleLower !== required) {
    if (roleLower === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/customer/home" replace />;
  }

  return children;
}
