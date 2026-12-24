import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

export function TrustBadge({ icon, title, text, sx }) {
  return (
    <Stack direction="row" alignItems="flex-start" spacing={1.5} sx={sx}>
      <Iconify icon={icon} width={26} sx={{ flexShrink: 0, color: 'primary.main' }} />
      <Box>
        <Typography variant="subtitle2" component="h3">
          {title}
        </Typography>
        {text && (
          <Typography variant="body2" sx={{ fontSize: 13, color: 'text.secondary' }}>
            {text}
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
