import { Suspense } from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';

import { useBoolean } from 'src/hooks/use-boolean';

import { LoadingState } from 'src/components/shop/common';

import { useGetReviewsQuery, useGetDashboardQuery } from 'src/store/Reducer/shop-api';

import { AdminHeader } from './admin-header';
import { AdminSidebar, ADMIN_SIDEBAR_WIDTH } from './admin-sidebar';

// ----------------------------------------------------------------------

function useAdminBadges() {
  const { data: dashboard } = useGetDashboardQuery();
  const { data: pendingReviews } = useGetReviewsQuery({ status: 'Pending' });
  return {
    pendingOrders: dashboard?.kpis.pendingOrders ?? 0,
    lowStock: dashboard?.kpis.lowStock ?? 0,
    pendingReviews: pendingReviews?.length ?? 0,
  };
}

export function AdminLayout({ children }) {
  const nav = useBoolean();
  const badges = useAdminBadges();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Desktop: persistent sidebar */}
      <Drawer variant="permanent" open sx={{ display: { xs: 'none', lg: 'block' } }} PaperProps={{ sx: { width: ADMIN_SIDEBAR_WIDTH, border: 'none' } }}>
        <AdminSidebar badges={badges} />
      </Drawer>

      {/* Mobile & tablet: temporary drawer */}
      <Drawer
        variant="temporary"
        open={nav.value}
        onClose={nav.onFalse}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { lg: 'none' } }}
        PaperProps={{ sx: { width: ADMIN_SIDEBAR_WIDTH, border: 'none' } }}
      >
        <AdminSidebar badges={badges} onNavigate={nav.onFalse} />
      </Drawer>

      <AdminHeader onOpenNav={nav.onTrue} badges={badges} />

      <Box component="main" sx={{ ml: { lg: `${ADMIN_SIDEBAR_WIDTH}px` }, px: { xs: 2, sm: 3, lg: 4 }, py: { xs: 3, md: 4 }, maxWidth: { xl: 1600 + ADMIN_SIDEBAR_WIDTH } }}>
        <Suspense fallback={<LoadingState />}>{children}</Suspense>
      </Box>
    </Box>
  );
}
