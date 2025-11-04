import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';
import PhysioRoute from './PhysioRoute';

// Public Pages
import Home from '../pages/public/Home';
import ResetPassword from '../pages/public/ResetPassword';

// Protected Pages
import BookingManagement from '../pages/protected/BookingManagement';
import AdminDashboard from '../pages/protected/AdminDashboard';
import PhysioDashboard from '../pages/protected/PhysioDashboard';
import UserProfile from '../pages/protected/UserProfile';
import NotFound from '../pages/public/NotFound';
import PhysioRegistration from '../pages/protected/PhysioRegistration';
import PhysioRegistrationForm from '../pages/protected/PhysioRegistrationForm';
import BookingComponent from '../pages/public/BookingComponent';
import BuyNowComponent from '../pages/public/BuyNowComponent';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/booking" element={<BookingComponent />} />
      <Route path="/buynow" element={<BuyNowComponent />} />

      {/* Protected Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/bookings" element={<BookingManagement />} />
        <Route path="/bookings/new" element={<BookingManagement />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/physios/new" element={<PhysioRegistration />} />
        <Route path="/admin/physios/:id/edit" element={<PhysioRegistrationForm />} />
      </Route>

      {/* Physio Routes */}
      <Route element={<PhysioRoute />}>
        <Route path="/physio/dashboard" element={<PhysioDashboard />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default AppRoutes;