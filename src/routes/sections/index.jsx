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

export function Router() {
  return useRoutes([
    ...storeRoutes,

    ...adminRoutes,

    ...authRoutes,
    ...authDemoRoutes,

    ...dashboardRoutes,

    ...adminDashboardRoutes,

    ...superAdminDashboardRoutes,

    ...mainRoutes,

    ...componentsRoutes,

    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
