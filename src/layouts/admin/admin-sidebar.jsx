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

export const ADMIN_SIDEBAR_WIDTH = 256;

const isActive = (pathname, item) => (item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`));

const itemSx = (active) => ({
  mb: 0.25,
  px: 1.5,
  minHeight: 40,
  borderRadius: 1.5,
  color: active ? 'primary.main' : 'text.primary',
  bgcolor: active ? 'primary.lighter' : 'transparent',
  '&:hover': { bgcolor: active ? 'primary.lighter' : 'background.neutral' },
  '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'info.main' },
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
      <ListItemIcon sx={{ mr: 1.5, color: active ? 'primary.main' : 'text.secondary' }}>
        <Iconify icon={item.icon} width={20} />
      </ListItemIcon>
      <ListItemText primary={item.title} primaryTypographyProps={{ typography: 'body2', fontWeight: active ? 600 : 500 }} />
      {!!badge && (
        <Chip label={badge} size="small" sx={{ height: 20, fontSize: 12, fontWeight: 600, color: 'text.primary', bgcolor: 'grey.200' }} aria-label={`${badge} pending`} />
      )}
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
        <List disablePadding sx={{ pl: 4, mb: 0.5 }}>
          {item.children.map((child) => {
            const childActive = isActive(pathname, child);
            return (
              <ListItemButton
                key={child.href}
                component={RouterLink}
                href={child.href}
                onClick={onNavigate}
                aria-current={childActive ? 'page' : undefined}
                sx={{ ...itemSx(false), minHeight: 36, color: childActive ? 'primary.main' : 'text.secondary', fontWeight: childActive ? 600 : 400 }}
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
    <Stack sx={{ height: 1, bgcolor: 'background.paper' }}>
      <Box sx={{ px: 2.5, pt: 2, pb: 1.5 }}>
        <AppLogo href={paths.admin.root} size={38} />
      </Box>

      <Scrollbar sx={{ flexGrow: 1 }}>
        <Box component="nav" aria-label="Admin" sx={{ px: 1.5, pb: 3 }}>
          {ADMIN_NAV.map((group) => (
            <List
              key={group.subheader}
              disablePadding
              subheader={
                <ListSubheader disableSticky sx={{ mt: 1, px: 1.5, bgcolor: 'transparent', color: 'text.secondary', typography: 'caption', fontWeight: 600, lineHeight: '32px' }}>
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
          sx={{ ...itemSx(false), justifyContent: 'center', border: (theme) => `solid 1px ${theme.vars.palette.grey[300]}` }}
        >
          <Iconify icon="solar:shop-2-linear" width={20} sx={{ mr: 1 }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            View store
          </Typography>
          <Iconify icon="eva:external-link-fill" width={14} sx={{ ml: 0.75, opacity: 0.6 }} />
        </ListItemButton>
      </Box>
    </Stack>
  );
}
