import { Navigate, useRoutes } from 'react-router-dom';

import { adminDashboardRoutes } from './admin-dashboard';
import { superAdminDashboardRoutes } from './super-admin-dashboard';
import { authRoutes } from './auth';
import { authDemoRoutes } from './auth-demo';
import { componentsRoutes } from './components';
import { dashboardRoutes } from './dashboard';
import { mainRoutes } from './main';
import { storeRoutes } from './store';
import { adminRoutes } from './admin';

// ----------------------------------------------------------------------

export function Router() {
  return useRoutes([
    // New Insaf Cloth House — public store (served from "/")
    ...storeRoutes,

    // New Insaf Cloth House — admin panel ("/admin")
    ...adminRoutes,

    // Auth (sign-in moved from "/" to "/auth/sign-in")
    ...authRoutes,
    ...authDemoRoutes,

    // Dashboard
    ...dashboardRoutes,

    // Admin Dashboard
    ...adminDashboardRoutes,

    // Super Admin Dashboard
    ...superAdminDashboardRoutes,

    // Main
    ...mainRoutes,

    // Components
    ...componentsRoutes,

    // No match
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
