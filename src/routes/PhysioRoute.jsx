import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PhysioRoute = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  
  return isAuthenticated && user?.role === 'PHYSIO' ? 
    <Outlet /> : 
    <Navigate to="/login" replace />;
};

export default PhysioRoute;