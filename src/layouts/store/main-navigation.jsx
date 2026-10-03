import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { STORE_NAV } from './nav-config';

// ----------------------------------------------------------------------

export const isNavActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

export function MainNavigation() {
  const pathname = usePathname();

  return (
    <Stack component="nav" aria-label="Main" sx={{ borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`, display: { xs: 'none', md: 'flex' } }}>
      <Container maxWidth="xl">
        <Stack
          component="ul"
          direction="row"
          justifyContent="center"
          spacing={{ md: 2.25, lg: 3.5 }}
          sx={{ m: 0, p: 0, listStyle: 'none', overflowX: 'auto', scrollbarWidth: 'none' }}
        >
          {STORE_NAV.map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  component={RouterLink}
                  href={item.href}
                  underline="none"
                  aria-current={active ? 'page' : undefined}
                  sx={{
                    py: 1.5,
                    display: 'block',
                    position: 'relative',
                    whiteSpace: 'nowrap',
                    typography: 'body2',
                    fontWeight: active ? 600 : 500,
                    letterSpacing: '0.02em',
                    color: item.highlight ? 'error.main' : active ? 'primary.main' : 'text.primary',
                    transition: (theme) => theme.transitions.create('color'),
                    '&::after': {
                      content: '""',
                      left: 0,
                      right: 0,
                      bottom: 6,
                      height: 2,
                      position: 'absolute',
                      bgcolor: 'secondary.main',
                      transform: active ? 'scaleX(1)' : 'scaleX(0)',
                      transition: (theme) => theme.transitions.create('transform'),
                    },
                    '&:hover': { color: 'primary.main', '&::after': { transform: 'scaleX(1)' } },
                  }}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </Stack>
      </Container>
    </Stack>
  );
}
