import { useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { MAIN_NAV } from './nav-config';

export const isNavActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

const linkSx = (item, active) => ({
  px: { md: 0.875, lg: 1.5 },
  py: 1,
  gap: 0.25,
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  whiteSpace: 'nowrap',
  typography: 'body2',
  fontWeight: 500,
  borderRadius: 1,
  color: item.highlight ? 'error.main' : 'text.primary',
  '&::after': {
    content: '""',
    left: { md: 8, lg: 12 },
    right: { md: 8, lg: 12 },
    bottom: 2,
    height: '2px',
    position: 'absolute',
    bgcolor: 'currentColor',
    transformOrigin: 'left',
    transform: active ? 'scaleX(1)' : 'scaleX(0)',
    transition: (theme) => theme.transitions.create('transform', { duration: 200 }),
  },
  '&:hover::after': { transform: 'scaleX(1)' },
});

function NavGroup({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const active = isNavActive(pathname, item.href) || item.children.some((child) => isNavActive(pathname, child.href));
  const close = () => setOpen(false);

  return (
    <Box
      component="li"
      sx={{ position: 'relative' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onFocus={() => setOpen(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        triggerRef.current?.focus();
        close();
      }}
    >
      <Link
        ref={triggerRef}
        component={RouterLink}
        href={item.href}
        underline="none"
        aria-expanded={open}
        aria-current={pathname === item.href ? 'page' : undefined}
        onClick={close}
        sx={linkSx(item, active)}
      >
        {item.title}
        <Iconify icon="eva:arrow-ios-downward-fill" width={16} sx={{ color: 'text.secondary' }} />
      </Link>

      <Fade in={open} timeout={150} unmountOnExit>
        {/* Padding, not margin, keeps the pointer inside the group on its way down */}
        <Box sx={{ position: 'absolute', left: 0, top: '100%', pt: 1.5, zIndex: 1 }}>
          <Stack
            component="ul"
            sx={{ m: 0, p: 1, minWidth: 220, listStyle: 'none', borderRadius: 1.5, bgcolor: 'background.paper', boxShadow: (theme) => theme.customShadows.dropdown }}
          >
            {[...item.children, { title: `All ${item.title}`, href: item.href, all: true }].map((child) => (
              <li key={child.title}>
                <Link
                  component={RouterLink}
                  href={child.href}
                  underline="none"
                  onClick={close}
                  sx={{
                    px: 1.5,
                    py: 1,
                    display: 'block',
                    borderRadius: 1,
                    typography: 'body2',
                    fontWeight: child.all || pathname === child.href ? 600 : 400,
                    color: child.all ? 'primary.main' : 'text.primary',
                    '&:hover, &:focus-visible': { bgcolor: 'background.neutral' },
                  }}
                >
                  {child.title}
                </Link>
              </li>
            ))}
          </Stack>
        </Box>
      </Fade>
    </Box>
  );
}

export function MainNavigation({ sx }) {
  const pathname = usePathname();

  return (
    <Box component="nav" aria-label="Main" sx={sx}>
      <Stack component="ul" direction="row" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {MAIN_NAV.map((item) => {
          if (item.children) return <NavGroup key={item.href} item={item} pathname={pathname} />;
          const active = isNavActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link component={RouterLink} href={item.href} underline="none" aria-current={active ? 'page' : undefined} sx={linkSx(item, active)}>
                {item.title}
              </Link>
            </li>
          );
        })}
      </Stack>
    </Box>
  );
}
