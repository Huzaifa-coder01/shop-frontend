import { Suspense } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { LoadingState } from 'src/components/shop/common';

import { CartDrawer } from './cart-drawer';
import { StoreHeader } from './store-header';
import { StoreFooter } from './store-footer';
import { AnnouncementBar } from './announcement-bar';
import { FloatingActions } from './floating-actions';
import { MobileBottomNav, MOBILE_BOTTOM_NAV_HEIGHT } from './mobile-bottom-nav';

// ----------------------------------------------------------------------

export function StoreLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        // room for the fixed mobile bottom navigation
        pb: { xs: `${MOBILE_BOTTOM_NAV_HEIGHT}px`, md: 0 },
      }}
    >
      <Link
        href="#main-content"
        sx={{
          position: 'absolute',
          left: 16,
          top: -60,
          zIndex: 2000,
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: 'primary.main',
          color: 'common.white',
          '&:focus': { top: 16 },
        }}
      >
        Skip to content
      </Link>

      <AnnouncementBar />
      <StoreHeader />

      <Box component="main" id="main-content" tabIndex={-1} sx={{ flexGrow: 1, outline: 'none' }}>
        <Suspense fallback={<LoadingState />}>{children}</Suspense>
      </Box>

      <StoreFooter />

      <CartDrawer />
      <FloatingActions />
      <MobileBottomNav />
    </Box>
  );
}
