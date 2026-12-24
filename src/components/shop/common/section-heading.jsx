import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

export function SectionHeading({ id, title, subtitle, actionLabel, actionHref, component = 'h2', sx }) {
  return (
    <Stack direction="row" alignItems="flex-end" justifyContent="space-between" spacing={2} sx={{ mb: { xs: 2.5, md: 4 }, ...sx }}>
      <Box sx={{ minWidth: 0 }}>
        <Typography id={id} variant="h2" component={component} sx={{ textWrap: 'balance' }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" sx={{ mt: 0.75, color: 'text.secondary', maxWidth: 560, fontSize: { xs: 15, md: 16 } }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {actionHref && (
        <Button
          component={RouterLink}
          href={actionHref}
          aria-label={`${actionLabel ?? 'View all'}: ${title}`}
          endIcon={<Iconify icon="eva:arrow-forward-fill" width={18} />}
          sx={{ flexShrink: 0, mr: -1, whiteSpace: 'nowrap' }}
        >
          {actionLabel ?? 'View all'}
        </Button>
      )}
    </Stack>
  );
}
