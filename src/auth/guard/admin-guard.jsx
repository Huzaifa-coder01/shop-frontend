import { Navigate, useLocation } from 'react-router-dom';

import Box from '@mui/material/Box';

import { paths } from 'src/routes/paths';

import { LoadingState } from 'src/components/shop/common';

import { AdminLoginView } from 'src/sections/admin/auth';

import { useAdminSession } from 'src/features/admin/use-admin-session';

// ----------------------------------------------------------------------
// /admin          -> login screen when signed out, dashboard when signed in
// /admin/anything -> redirects to /admin?returnTo=... when signed out
// ----------------------------------------------------------------------

export function AdminGuard({ children }) {
  const { pathname, search } = useLocation();
  const { isAdmin, ready } = useAdminSession();

  if (!ready) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <LoadingState label="Checking your session…" />
      </Box>
    );
  }

  if (isAdmin) return children;

  const isRoot = pathname.replace(/\/$/, '') === paths.admin.root;
  if (isRoot) return <AdminLoginView />;

  return <Navigate to={`${paths.admin.root}?returnTo=${encodeURIComponent(pathname + search)}`} replace />;
}
