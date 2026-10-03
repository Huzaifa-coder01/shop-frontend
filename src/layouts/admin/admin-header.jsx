import { useState } from 'react';

import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemIcon from '@mui/material/ListItemIcon';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { varAlpha } from 'src/theme/styles';

import { initials } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { useAdminSession } from 'src/features/admin/use-admin-session';

import { ADMIN_SIDEBAR_WIDTH } from './admin-sidebar';

// ----------------------------------------------------------------------

export function AdminHeader({ onOpenNav, badges }) {
  const router = useRouter();
  const { user, signOut } = useAdminSession();
  const [anchor, setAnchor] = useState(null);
  const userName = user?.basicInfo?.name ?? 'Store Admin';

  const handleSignOut = () => {
    setAnchor(null);
    router.replace(paths.admin.root);
    signOut();
    toast.info('You have been signed out');
  };
  const notifications = (badges?.pendingOrders ?? 0) + (badges?.pendingReviews ?? 0) + (badges?.lowStock ?? 0);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        width: { lg: `calc(100% - ${ADMIN_SIDEBAR_WIDTH}px)` },
        ml: { lg: `${ADMIN_SIDEBAR_WIDTH}px` },
        backdropFilter: 'blur(8px)',
        bgcolor: (theme) => varAlpha(theme.vars.palette.background.defaultChannel, 0.9),
        borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 60, md: 68 }, gap: 1 }}>
        <IconButton onClick={onOpenNav} aria-label="Open navigation" sx={{ display: { lg: 'none' }, ml: -1 }}>
          <Iconify icon="solar:hamburger-menu-linear" width={24} />
        </IconButton>

        <Typography variant="subtitle2" sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
          New Insaf Cloth House
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Tooltip title="Add product">
          <IconButton component={RouterLink} href={paths.admin.products.new} aria-label="Add product" color="primary">
            <Iconify icon="solar:add-square-bold-duotone" width={24} />
          </IconButton>
        </Tooltip>

        <Tooltip title="Notifications">
          <IconButton aria-label={`Notifications, ${notifications} items need attention`} onClick={(e) => setAnchor({ type: 'notifications', el: e.currentTarget })}>
            <Badge badgeContent={notifications} color="error" max={99}>
              <Iconify icon="solar:bell-bing-bold-duotone" width={24} />
            </Badge>
          </IconButton>
        </Tooltip>

        <IconButton aria-label={`Account menu for ${userName}`} onClick={(e) => setAnchor({ type: 'account', el: e.currentTarget })} sx={{ p: 0.5 }}>
          <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', color: 'secondary.lighter', fontSize: 14, fontWeight: 700 }}>{initials(userName)}</Avatar>
        </IconButton>

        <Menu
          anchorEl={anchor?.el}
          open={anchor?.type === 'notifications'}
          onClose={() => setAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { sx: { width: 300 } } }}
        >
          <Typography variant="subtitle2" sx={{ px: 2, py: 1 }}>
            Needs attention
          </Typography>
          <Divider />
          {[
            { label: 'Pending orders', value: badges?.pendingOrders, href: `${paths.admin.orders.root}?status=Pending`, icon: 'solar:cart-large-2-bold-duotone' },
            { label: 'Reviews awaiting approval', value: badges?.pendingReviews, href: paths.admin.reviews, icon: 'solar:star-bold-duotone' },
            { label: 'Low / out of stock products', value: badges?.lowStock, href: `${paths.admin.products.root}?status=Low Stock`, icon: 'solar:box-bold-duotone' },
          ].map((row) => (
            <MenuItem key={row.label} component={RouterLink} href={row.href} onClick={() => setAnchor(null)}>
              <ListItemIcon>
                <Iconify icon={row.icon} sx={{ color: 'primary.main' }} />
              </ListItemIcon>
              <Typography variant="body2" sx={{ flexGrow: 1 }}>
                {row.label}
              </Typography>
              <Typography variant="subtitle2">{row.value ?? 0}</Typography>
            </MenuItem>
          ))}
        </Menu>

        <Menu
          anchorEl={anchor?.el}
          open={anchor?.type === 'account'}
          onClose={() => setAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Stack sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2">{userName}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {user?.basicInfo?.email}
            </Typography>
            <Typography variant="caption" sx={{ color: 'secondary.dark', fontWeight: 600 }}>
              {user?.role ?? 'Administrator'}
            </Typography>
          </Stack>
          <Divider />
          <MenuItem component={RouterLink} href={paths.admin.settings} onClick={() => setAnchor(null)}>
            <ListItemIcon>
              <Iconify icon="solar:settings-linear" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <MenuItem component={RouterLink} href={paths.shop.root} target="_blank" onClick={() => setAnchor(null)}>
            <ListItemIcon>
              <Iconify icon="solar:shop-2-linear" />
            </ListItemIcon>
            View Store
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleSignOut} sx={{ color: 'error.main' }}>
            <ListItemIcon>
              <Iconify icon="solar:logout-2-linear" sx={{ color: 'error.main' }} />
            </ListItemIcon>
            Sign out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
