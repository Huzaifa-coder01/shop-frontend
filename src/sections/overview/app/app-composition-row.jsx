import PropTypes from 'prop-types';
import { Box, LinearProgress, Stack } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import { fUsd } from 'src/sections/_super-admin/commission-master-view/commission-master-config';

export function CompositionRow({ label, value, total, color, icon }) {
  const share = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.75 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Iconify icon={icon} width={18} sx={{ color: `${color}.main` }} />
          <Box sx={{ typography: 'body2' }}>{label}</Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="baseline">
          <Box sx={{ typography: 'subtitle2' }}>{fUsd(value)}</Box>
          <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{share}%</Box>
        </Stack>
      </Stack>

      <LinearProgress variant="determinate" value={share} color={color} sx={{ height: 6, borderRadius: 1 }} />
    </Box>
  );
}

CompositionRow.propTypes = {
  label: PropTypes.string,
  value: PropTypes.number,
  total: PropTypes.number,
  color: PropTypes.string,
  icon: PropTypes.string,
};
