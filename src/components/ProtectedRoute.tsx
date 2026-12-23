import { Navigate, Outlet } from 'react-router-dom';
import type { UserRole } from '../types/roles';

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
  currentUserRole?: UserRole | null; // Wired to Amplify Auth in m1-1
}

export function ProtectedRoute({
  allowedRoles,
  currentUserRole = 'PLAYER', // Temporary dev default until m1-1 is merged
}: ProtectedRouteProps) {
  if (!currentUserRole) {
    return <Navigate to="/access/login" replace />;
  }

  if (!allowedRoles.includes(currentUserRole)) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="text-lg font-bold text-red-700">403 — Access Denied</h2>
        <p className="mt-2 text-sm text-red-600">
          Your role ({currentUserRole}) does not have permission to view this page.
        </p>
      </div>
    );
  }

  return <Outlet />;
}