import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { fNumber } from 'src/utils/format-number';

import { varAlpha } from 'src/theme/styles';

import { SvgColor } from 'src/components/svg-color';

export function CourseWidgetSummary({ sx, icon, title, total, currency, color = 'warning', helperText, helperColor, loading, ...other }) {
  const theme = useTheme();

  return (
    <Card sx={{ py: 3, pl: 3, pr: 2.5, ...sx }} {...other}>
      <Box sx={{ flexGrow: 1 }}>
        {loading ? (
          <Box sx={{ height: 42, display: 'flex', alignItems: 'center' }}>
            <CircularProgress size={24} thickness={4} sx={{ color: `${color}.main` }} />
          </Box>
        ) : (
          <Box sx={{ typography: 'h3' }}>{currency ? `${currency} ${fNumber(total)}` : fNumber(total)}</Box>
        )}

        <Typography noWrap variant="subtitle2" component="div" sx={{ color: 'text.secondary', py: 0.2 }}>
          {title}
        </Typography>

        {!loading && !!helperText && (
          <Box
            component="span"
            sx={{
              mt: 0.9,
              px: 1,
              py: 0.35,
              display: 'inline-flex',
              borderRadius: 0.8,
              typography: 'caption',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: theme.vars.palette[helperColor || color].dark,
              bgcolor: varAlpha(theme.vars.palette[helperColor || color].mainChannel, 0.16),
            }}
          >
            {helperText}
          </Box>
        )}
      </Box>

      <SvgColor
        src={icon}
        sx={{
          top: 24,
          right: 20,
          width: 36,
          height: 36,
          position: 'absolute',
          background: `linear-gradient(135deg, ${theme.vars.palette[color].main} 0%, ${theme.vars.palette[color].dark} 100%)`,
        }}
      />

      <Box
        sx={{
          top: -44,
          width: 160,
          zIndex: -1,
          height: 160,
          right: -104,
          opacity: 0.12,
          borderRadius: 3,
          position: 'absolute',
          transform: 'rotate(40deg)',
          background: `linear-gradient(to right, ${theme.vars.palette[color].main} 0%, ${varAlpha(theme.vars.palette[color].mainChannel, 0)} 100%)`,
        }}
      />
    </Card>
  );
}
