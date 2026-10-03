import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { CONFIG } from 'src/config-global';
import { varAlpha } from 'src/theme/styles';

// ----------------------------------------------------------------------

export function Section({ sx, layoutQuery, ...other }) {
  const theme = useTheme();

  const primaryDark = theme.vars?.palette?.primary?.dark || theme.palette.primary.dark;
  const primaryMain = theme.vars?.palette?.primary?.main || theme.palette.primary.main;
  const primaryLight = theme.vars?.palette?.primary?.light || theme.palette.primary.light;

  return (
    <Box
      sx={{
        flex: '1 1 0',
        px: { md: 6, lg: 8 },
        py: { md: 6, lg: 8 },
        width: 1,
        maxWidth: 'none',
        display: 'none',
        position: 'relative',
        overflow: 'hidden',
        color: 'common.white',
        bgcolor: primaryMain,
        backgroundImage: `linear-gradient(145deg, ${primaryDark} 0%, ${primaryMain} 52%, ${primaryLight} 100%)`,
        [theme.breakpoints.up(layoutQuery)]: {
          flex: '0 0 50%',
          maxWidth: '50%',
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
          justifyContent: 'center',
        },
        ...sx,
      }}
      {...other}
    >
      <Box
        sx={{
          top: -120,
          left: -80,
          width: 520,
          height: 520,
          borderRadius: '50%',
          position: 'absolute',
          border: `1px solid ${varAlpha(theme.vars.palette.common.whiteChannel, 0.18)}`,
        }}
      />

      <Box
        sx={{
          right: -180,
          bottom: -260,
          width: 820,
          height: 820,
          borderRadius: '50%',
          position: 'absolute',
          border: `1px solid ${varAlpha(theme.vars.palette.common.whiteChannel, 0.12)}`,
        }}
      />

      <Box
        sx={{
          right: -120,
          bottom: -200,
          width: 680,
          height: 680,
          borderRadius: '50%',
          position: 'absolute',
          border: `1px solid ${varAlpha(theme.vars.palette.common.whiteChannel, 0.1)}`,
        }}
      />

      <Box
        sx={{
          zIndex: 1,
          width: '66%',
          minWidth: { md: 390, lg: 450 },
          maxWidth: 650,
          borderRadius: 5,
          px: { md: 5, lg: 5 },
          py: { md: 5, lg: 5 },
          position: 'relative',
          border: `1px solid ${varAlpha(theme.vars.palette.common.whiteChannel, 0.24)}`,
          bgcolor: varAlpha(theme.vars.palette.common.whiteChannel, 0.14),
          boxShadow: `0 24px 60px ${varAlpha(theme.vars.palette.common.blackChannel, 0.28)}`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            top: 0,
            left: 0,
            right: 0,
            height: '45%',
            position: 'absolute',
            pointerEvents: 'none',
            background: `linear-gradient(180deg, ${varAlpha(theme.vars.palette.common.whiteChannel, 0.1)} 0%, ${varAlpha(theme.vars.palette.common.whiteChannel, 0)} 100%)`,
          }}
        />

        <Box sx={{ zIndex: 1, position: 'relative' }}>
          <Typography
            sx={{
              mb: 2,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.8),
            }}
          >
            Admin Console
          </Typography>

          <Typography
            variant="h2"
            sx={{
              lineHeight: 1.08,
              fontWeight: 800,
              fontSize: { md: '3.1rem', lg: '2.4rem' },
            }}
          >
            Welcome back, admin.
          </Typography>

          <Typography
            sx={{
              mt: 2,
              fontSize: '1.4rem',
              fontWeight: 600,
              lineHeight: 1.2,
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.9),
            }}
          >
            Command center for New Insaf
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontSize: '1rem',
              lineHeight: 1.55,
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.86),
            }}
          >
            Track transactions, verify users, and keep the platform running — all from one place.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontSize: '0.9rem',
              fontWeight: 500,
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.78),
            }}
          >
            Restricted access. Authorized personnel only.
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{
          zIndex: 1,
          mt: 3,
          fontSize: '0.875rem',
          color: varAlpha(theme.vars.palette.common.whiteChannel, 0.58),
        }}
      >
        {`© ${new Date().getFullYear()} ${CONFIG.site.name}. All rights reserved.`}
      </Typography>
    </Box>
  );
}
