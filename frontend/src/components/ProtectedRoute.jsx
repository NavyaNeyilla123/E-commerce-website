import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  // Check if user info or token exists in localStorage
  const isAuthenticated = localStorage.getItem('userInfo') || localStorage.getItem('token');

  // If not logged in, force redirect them straight to the login screen
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If logged in, let them through to see the store!
  return children;
}