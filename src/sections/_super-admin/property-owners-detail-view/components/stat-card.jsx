import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import { varAlpha } from 'src/theme/styles';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function StatCard({ title, value, icon, color = 'primary', sx, ...other }) {
  return (
    <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, ...sx }} {...other}>
      <Box
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          display: 'flex',
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          color: `${color}.dark`,
          bgcolor: (theme) => varAlpha(theme.vars.palette[color].mainChannel, 0.16),
        }}
      >
        <Iconify icon={icon} width={24} />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ typography: 'body2', color: 'text.secondary' }}>{title}</Box>
        <Box sx={{ typography: 'h5', mt: 0.25 }}>{value}</Box>
      </Box>
    </Card>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string,
  sx: PropTypes.object,
};
