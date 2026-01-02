import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import DealsPage from '../pages/deals/DealsPage';
import DealDetailsPage from '../pages/deals/DealDetailsPage';
import AdminPage from '../pages/admin/AdminPage';
import UserManagementPage from '../pages/admin/UserManagementPage';
import AnalyticsPage from '../pages/analytics/AnalyticsPage';

import PrivateRoute from './PrivateRoute';
import RoleRoute from './RoleRoute';
import MainLayout from '../layout/MainLayout';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected */}
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DealsPage />} />
          <Route path="/deals/:id" element={<DealDetailsPage />} />

          {/* Analytics – USER + ADMIN */}
          <Route path="/analytics" element={<AnalyticsPage />} />

          {/* ADMIN ONLY */}
          <Route element={<RoleRoute allowedRoles={['ADMIN']} />}>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/users" element={<UserManagementPage />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
