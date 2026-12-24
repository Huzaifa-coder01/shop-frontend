import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/utils/constants';

export function AppLogo({ href = '/', compact = false, inverted = false, size = 44, sx }) {
  return (
    <Link component={RouterLink} href={href} underline="none" aria-label={`${BRAND.name} home`} sx={{ display: 'inline-flex', flexShrink: 0, ...sx }}>
      <Stack direction="row" alignItems="center" spacing={1.25}>
        <Box
          component="img"
          src={BRAND.logo}
          alt=""
          aria-hidden
          sx={{ width: size, height: size, borderRadius: 1.5, flexShrink: 0, ...(inverted && { outline: '1px solid rgba(255, 255, 255, 0.24)' }) }}
        />
        {!compact && (
          <Box sx={{ lineHeight: 1 }}>
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: 400,
                fontSize: { xs: 20, md: 22 },
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
                color: inverted ? 'common.white' : 'text.primary',
              }}
            >
              New Insaf
            </Typography>
            <Typography
              component="span"
              sx={{
                mt: 0.25,
                display: 'block',
                fontSize: 12,
                fontWeight: 500,
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                color: inverted ? 'rgba(255, 255, 255, 0.72)' : 'text.secondary',
              }}
            >
              Cloth House
            </Typography>
          </Box>
        )}
      </Stack>
    </Link>
  );
}
