import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';

import Landing from '../pages/Landing';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import OTPVerification from '../pages/auth/OTPVerification';
import NotFound from '../pages/NotFound';

import DashboardHome from '../pages/dashboard/DashboardHome';
import ThreatMonitoring from '../pages/dashboard/ThreatMonitoring';
import ActivityLogs from '../pages/dashboard/ActivityLogs';
import Analytics from '../pages/dashboard/Analytics';
import Reports from '../pages/dashboard/Reports';
import Notifications from '../pages/dashboard/Notifications';
import Settings from '../pages/dashboard/Settings';
import Profile from '../pages/dashboard/Profile';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/dashboard/threats" element={<ThreatMonitoring />} />
        <Route path="/dashboard/activity" element={<ActivityLogs />} />
        <Route path="/dashboard/analytics" element={<Analytics />} />
        <Route path="/dashboard/reports" element={<Reports />} />
        <Route path="/dashboard/notifications" element={<Notifications />} />
        <Route path="/dashboard/settings" element={<Settings />} />
        <Route path="/dashboard/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
