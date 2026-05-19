import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user, token, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;

  if (!token || !user) return <Navigate to="/login" />;

  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" />;

  return children;
};

export default PrivateRoute;