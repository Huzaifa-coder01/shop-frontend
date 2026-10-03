import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { ShopBreadcrumbs } from '../common';

// ----------------------------------------------------------------------

export function AdminPageHeader({ title, subtitle, links = [], actions, sx }) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      alignItems={{ xs: 'flex-start', md: 'flex-end' }}
      justifyContent="space-between"
      spacing={2}
      sx={{ mb: { xs: 3, md: 4 }, ...sx }}
    >
      <Box sx={{ minWidth: 0 }}>
        {!!links.length && <ShopBreadcrumbs links={[{ name: 'Dashboard', href: paths.admin.root }, ...links]} sx={{ mb: 1 }} />}
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {actions && (
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ flexShrink: 0 }}>
          {actions}
        </Stack>
      )}
    </Stack>
  );
}
