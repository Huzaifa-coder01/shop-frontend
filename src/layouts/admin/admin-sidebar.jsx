import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import ListSubheader from '@mui/material/ListSubheader';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { AppLogo } from 'src/components/shop/common';

import { ADMIN_NAV } from './nav-config';

// ----------------------------------------------------------------------

export const ADMIN_SIDEBAR_WIDTH = 272;

const isActive = (pathname, item) => (item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`));

const itemSx = (active) => ({
  mb: 0.5,
  minHeight: 44,
  borderRadius: 1,
  color: active ? 'common.white' : 'rgba(255, 244, 236, 0.72)',
  bgcolor: active ? 'rgba(212, 185, 138, 0.18)' : 'transparent',
  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: 'common.white' },
  '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'secondary.light' },
  ...(active && {
    '&::before': { content: '""', position: 'absolute', left: 0, top: 10, bottom: 10, width: 3, borderRadius: 2, bgcolor: 'secondary.main' },
  }),
});

function NavItem({ item, pathname, badges, onNavigate }) {
  const active = isActive(pathname, item);
  const [open, setOpen] = useState(active);
  const badge = item.badge ? badges?.[item.badge] : 0;

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  const content = (
    <>
      <ListItemIcon sx={{ minWidth: 36, color: active ? 'secondary.light' : 'inherit' }}>
        <Iconify icon={item.icon} width={22} />
      </ListItemIcon>
      <ListItemText primary={item.title} primaryTypographyProps={{ typography: 'body2', fontWeight: active ? 600 : 500 }} />
      {!!badge && <Chip label={badge} size="small" color="secondary" sx={{ height: 20, fontSize: 11, fontWeight: 700 }} aria-label={`${badge} pending`} />}
    </>
  );

  if (!item.children) {
    return (
      <ListItemButton component={RouterLink} href={item.href} onClick={onNavigate} aria-current={active ? 'page' : undefined} sx={itemSx(active)}>
        {content}
      </ListItemButton>
    );
  }

  return (
    <>
      <ListItemButton onClick={() => setOpen((v) => !v)} aria-expanded={open} sx={itemSx(active)}>
        {content}
        <Iconify icon={open ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'} width={16} />
      </ListItemButton>
      <Collapse in={open} unmountOnExit>
        <List disablePadding sx={{ pl: 4.5, mb: 0.5 }}>
          {item.children.map((child) => {
            const childActive = isActive(pathname, child);
            return (
              <ListItemButton
                key={child.href}
                component={RouterLink}
                href={child.href}
                onClick={onNavigate}
                aria-current={childActive ? 'page' : undefined}
                sx={{ ...itemSx(false), minHeight: 36, color: childActive ? 'secondary.light' : 'rgba(255, 244, 236, 0.64)', fontWeight: childActive ? 600 : 400 }}
              >
                <Typography variant="body2" sx={{ fontWeight: 'inherit' }}>
                  {child.title}
                </Typography>
              </ListItemButton>
            );
          })}
        </List>
      </Collapse>
    </>
  );
}

export function AdminSidebar({ badges, onNavigate }) {
  const pathname = usePathname();

  return (
    <Stack sx={{ height: 1, bgcolor: 'primary.darker', color: 'common.white', backgroundImage: 'linear-gradient(180deg, rgba(107,31,43,0.55) 0%, rgba(48,12,19,0) 60%)' }}>
      <Box sx={{ px: 2.5, py: 2.5 }}>
        <AppLogo href={paths.admin.root} inverted size={42} />
        <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'secondary.light', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          Admin Panel
        </Typography>
      </Box>

      <Scrollbar sx={{ flexGrow: 1 }}>
        <Box component="nav" aria-label="Admin" sx={{ px: 1.5, pb: 3 }}>
          {ADMIN_NAV.map((group) => (
            <List
              key={group.subheader}
              disablePadding
              subheader={
                <ListSubheader disableSticky sx={{ bgcolor: 'transparent', color: 'rgba(212, 185, 138, 0.8)', typography: 'overline', fontSize: 11, lineHeight: '36px', px: 1.5 }}>
                  {group.subheader}
                </ListSubheader>
              }
            >
              {group.items.map((item) => (
                <NavItem key={item.href} item={item} pathname={pathname} badges={badges} onNavigate={onNavigate} />
              ))}
            </List>
          ))}
        </Box>
      </Scrollbar>

      <Box sx={{ p: 2 }}>
        <ListItemButton
          component={RouterLink}
          href={paths.shop.root}
          target="_blank"
          sx={{ ...itemSx(false), border: '1px solid rgba(212,185,138,0.35)', justifyContent: 'center' }}
        >
          <Iconify icon="solar:shop-2-bold-duotone" width={20} sx={{ mr: 1, color: 'secondary.light' }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            View Store
          </Typography>
          <Iconify icon="eva:external-link-fill" width={14} sx={{ ml: 0.75, opacity: 0.6 }} />
        </ListItemButton>
      </Box>
    </Stack>
  );
}
