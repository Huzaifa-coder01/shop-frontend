import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function ShopBreadcrumbs({ links, sx }) {
  return (
    <MuiBreadcrumbs aria-label="Breadcrumb" separator={<Iconify icon="eva:arrow-ios-forward-fill" width={14} />} sx={{ typography: 'body2', ...sx }}>
      {links.map((link, index) =>
        link.href && index < links.length - 1 ? (
          <Link key={link.name} component={RouterLink} href={link.href} color="text.secondary" underline="hover">
            {link.name}
          </Link>
        ) : (
          <Typography key={link.name} variant="body2" aria-current={index === links.length - 1 ? 'page' : undefined} sx={{ color: 'text.primary' }} noWrap>
            {link.name}
          </Typography>
        )
      )}
    </MuiBreadcrumbs>
  );
}
