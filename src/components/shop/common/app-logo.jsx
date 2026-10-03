import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/utils/constants';

// ----------------------------------------------------------------------

export function AppLogo({ href = '/', compact = false, inverted = false, size = 44, sx }) {
  return (
    <Link component={RouterLink} href={href} underline="none" aria-label={`${BRAND.name} home`} sx={{ display: 'inline-flex', flexShrink: 0, ...sx }}>
      <Stack direction="row" alignItems="center" spacing={1.25}>
        <Box component="img" src={BRAND.logo} alt="" aria-hidden sx={{ width: size, height: size, borderRadius: 1.5, flexShrink: 0 }} />
        {!compact && (
          <Box sx={{ lineHeight: 1 }}>
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: 700,
                fontSize: { xs: 17, md: 20 },
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
                color: inverted ? 'common.white' : 'primary.main',
              }}
            >
              New Insaf
            </Typography>
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: inverted ? 'secondary.light' : 'secondary.dark',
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
