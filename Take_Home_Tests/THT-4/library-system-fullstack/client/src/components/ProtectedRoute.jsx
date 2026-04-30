import React from "react";
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ allowedRoles = null }) {
  const { auth, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(auth?.role)) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
