import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Collapse from '@mui/material/Collapse';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';
import { AppLogo } from 'src/components/shop/common';

import { openCartDrawer, selectCartCount } from 'src/store/slices/cart-slice';
import { selectWishlistIds } from 'src/store/slices/wishlist-slice';

import { SearchBar } from './search-bar';
import { MainNavigation } from './main-navigation';
import { MobileNavDrawer } from './mobile-nav-drawer';

// ----------------------------------------------------------------------

const ACCOUNT_LINKS = [
  { label: 'My Wishlist', href: paths.shop.wishlist, icon: 'solar:heart-linear' },
  { label: 'My Cart', href: paths.shop.cart, icon: 'solar:cart-large-2-linear' },
  { label: 'Track My Order', href: paths.shop.trackOrder, icon: 'solar:delivery-linear' },
  { label: 'Checkout', href: paths.shop.checkout, icon: 'solar:card-linear' },
];

function AccountMenu() {
  const [anchor, setAnchor] = useState(null);

  return (
    <>
      <Tooltip title="Account">
        <IconButton aria-label="Account menu" aria-haspopup="menu" aria-expanded={!!anchor} onClick={(e) => setAnchor(e.currentTarget)}>
          <Iconify icon="solar:user-rounded-linear" width={24} />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchor}
        open={!!anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {ACCOUNT_LINKS.map((link) => (
          <MenuItem key={link.href} component={RouterLink} href={link.href} onClick={() => setAnchor(null)}>
            <ListItemIcon>
              <Iconify icon={link.icon} />
            </ListItemIcon>
            {link.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export function StoreHeader() {
  const dispatch = useDispatch();
  const nav = useBoolean();
  const search = useBoolean();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistIds).length;

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        color: 'text.primary',
        backdropFilter: 'blur(10px)',
        bgcolor: (theme) => varAlpha(theme.vars.palette.background.defaultChannel, 0.92),
        borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 80 }, gap: { xs: 0.5, md: 3 } }}>
          <IconButton onClick={nav.onTrue} aria-label="Open menu" sx={{ display: { md: 'none' }, ml: -1 }}>
            <Iconify icon="solar:hamburger-menu-linear" width={24} />
          </IconButton>

          <AppLogo size={40} sx={{ mr: { xs: 'auto', md: 0 } }} />

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
            <SearchBar sx={{ maxWidth: 520 }} />
          </Box>

          <Stack direction="row" alignItems="center" spacing={{ xs: 0, sm: 0.5 }}>
            <IconButton aria-label={search.value ? 'Close search' : 'Open search'} aria-expanded={search.value} onClick={search.onToggle} sx={{ display: { md: 'none' } }}>
              <Iconify icon={search.value ? 'mingcute:close-line' : 'eva:search-fill'} width={22} />
            </IconButton>

            <Tooltip title="Wishlist">
              <IconButton component={RouterLink} href={paths.shop.wishlist} aria-label={`Wishlist, ${wishlistCount} items`}>
                <Badge badgeContent={wishlistCount} color="secondary">
                  <Iconify icon="solar:heart-linear" width={24} />
                </Badge>
              </IconButton>
            </Tooltip>

            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <AccountMenu />
            </Box>

            <Tooltip title="Cart">
              <IconButton onClick={() => dispatch(openCartDrawer())} aria-label={`Open cart, ${cartCount} items`} aria-haspopup="dialog">
                <Badge badgeContent={cartCount} color="primary" max={99}>
                  <Iconify icon="solar:bag-4-linear" width={24} />
                </Badge>
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>

        <Collapse in={search.value} unmountOnExit sx={{ display: { md: 'none' } }}>
          <Box sx={{ pb: 1.5 }}>
            <SearchBar autoFocus onDone={search.onFalse} />
          </Box>
        </Collapse>
      </Container>

      <MainNavigation />

      <MobileNavDrawer open={nav.value} onClose={nav.onFalse} />
    </AppBar>
  );
}
