import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function TrustBadge({ icon, title, text, direction = 'column', sx }) {
  const row = direction === 'row';
  return (
    <Stack direction={row ? 'row' : 'column'} alignItems="center" spacing={row ? 1.5 : 1.25} sx={{ textAlign: row ? 'left' : 'center', ...sx }}>
      <Box
        sx={{
          width: 56,
          height: 56,
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          borderRadius: '50%',
          color: 'primary.main',
          bgcolor: 'background.paper',
          border: (theme) => `solid 1px ${theme.vars.palette.secondary.light}`,
        }}
      >
        <Iconify icon={icon} width={28} />
      </Box>
      <Box>
        <Typography variant="subtitle2" component="h3">
          {title}
        </Typography>
        {text && (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {text}
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
