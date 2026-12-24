import { useDispatch, useSelector } from 'react-redux';

import Badge from '@mui/material/Badge';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { selectWishlistIds } from 'src/store/slices/wishlist-slice';
import { openCartDrawer, selectCartCount } from 'src/store/slices/cart-slice';

export const MOBILE_BOTTOM_NAV_HEIGHT = 64;

const actionSx = { minWidth: 0, px: 0.5, '& .MuiBottomNavigationAction-label': { fontSize: 11, mt: 0.25, '&.Mui-selected': { fontSize: 11, fontWeight: 600 } } };

export function MobileBottomNav() {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistIds).length;

  const value =
    (pathname === '/' && 'home') ||
    (pathname.startsWith('/search') && 'search') ||
    (pathname.startsWith('/wishlist') && 'wishlist') ||
    (pathname.startsWith('/cart') && 'cart') ||
    'shop';

  return (
    <Paper
      component="nav"
      aria-label="Quick navigation"
      elevation={0}
      sx={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderRadius: 0,
        display: { xs: 'block', md: 'none' },
        pb: 'env(safe-area-inset-bottom)',
        borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`,
      }}
    >
      <BottomNavigation showLabels value={value} sx={{ height: MOBILE_BOTTOM_NAV_HEIGHT, bgcolor: 'background.paper', '& .Mui-selected': { color: 'primary.main' } }}>
        <BottomNavigationAction sx={actionSx} value="home" label="Home" component={RouterLink} href={paths.shop.root} icon={<Iconify icon="solar:home-2-linear" width={22} />} />
        <BottomNavigationAction
          sx={actionSx}
          value="shop"
          label="Shop"
          component={RouterLink}
          href={paths.shop.products}
          icon={<Iconify icon="solar:shop-2-linear" width={22} />}
        />
        <BottomNavigationAction
          sx={actionSx}
          value="search"
          label="Search"
          component={RouterLink}
          href={paths.shop.search()}
          icon={<Iconify icon="eva:search-fill" width={22} />}
        />
        <BottomNavigationAction
          sx={actionSx}
          value="wishlist"
          label="Wishlist"
          component={RouterLink}
          href={paths.shop.wishlist}
          icon={
            <Badge badgeContent={wishlistCount} color="primary">
              <Iconify icon="solar:heart-linear" width={22} />
            </Badge>
          }
        />
        <BottomNavigationAction
          sx={actionSx}
          value="cart"
          label="Cart"
          aria-label={`Open cart, ${cartCount} items`}
          onClick={() => dispatch(openCartDrawer())}
          icon={
            <Badge badgeContent={cartCount} color="primary">
              <Iconify icon="solar:bag-4-linear" width={22} />
            </Badge>
          }
        />
      </BottomNavigation>
    </Paper>
  );
}
