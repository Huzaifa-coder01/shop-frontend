import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListSubheader from '@mui/material/ListSubheader';
import ListItemButton from '@mui/material/ListItemButton';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { AppLogo } from 'src/components/shop/common';

import { STORE_NAV } from './nav-config';
import { isNavActive } from './main-navigation';

// ----------------------------------------------------------------------

const GROUPS = [
  { key: undefined, label: 'Shop' },
  { key: 'Summer', label: 'Summer Fabrics' },
  { key: 'Winter', label: 'Winter Fabrics' },
];

export function MobileNavDrawer({ open, onClose }) {
  const pathname = usePathname();

  const renderItem = (item) => {
    const active = isNavActive(pathname, item.href);
    return (
      <ListItemButton
        key={item.href}
        component={RouterLink}
        href={item.href}
        onClick={onClose}
        selected={active}
        aria-current={active ? 'page' : undefined}
        sx={{ borderRadius: 1, typography: 'body2', fontWeight: active ? 600 : 500, color: item.highlight ? 'error.main' : 'text.primary' }}
      >
        {item.title}
      </ListItemButton>
    );
  };

  return (
    <Drawer open={open} onClose={onClose} PaperProps={{ sx: { width: 300, bgcolor: 'background.default' } }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 2 }}>
        <AppLogo size={38} />
        <IconButton onClick={onClose} aria-label="Close menu">
          <Iconify icon="mingcute:close-line" />
        </IconButton>
      </Stack>
      <Divider />

      <Box component="nav" aria-label="Mobile" sx={{ px: 1.5, py: 1, overflowY: 'auto' }}>
        {GROUPS.map((group) => (
          <List
            key={group.label}
            dense
            subheader={
              <ListSubheader disableSticky sx={{ bgcolor: 'transparent', typography: 'overline', color: 'secondary.dark', lineHeight: 3 }}>
                {group.label}
              </ListSubheader>
            }
          >
            {STORE_NAV.filter((item) => item.group === group.key).map(renderItem)}
          </List>
        ))}
      </Box>

      <Stack spacing={1} sx={{ mt: 'auto', p: 2 }}>
        {[
          { label: 'My Wishlist', href: paths.shop.wishlist, icon: 'solar:heart-bold-duotone' },
          { label: 'Track My Order', href: paths.shop.trackOrder, icon: 'solar:delivery-bold-duotone' },
        ].map((link) => (
          <ListItemButton
            key={link.href}
            component={RouterLink}
            href={link.href}
            onClick={onClose}
            sx={{ borderRadius: 1, border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
          >
            <Iconify icon={link.icon} sx={{ mr: 1.5, color: 'primary.main' }} />
            {link.label}
          </ListItemButton>
        ))}
      </Stack>
    </Drawer>
  );
}
