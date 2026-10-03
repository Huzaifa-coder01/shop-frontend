import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { REVENUE_STREAM_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

// ----------------------------------------------------------------------

export function AppRevenueStream() {
  const total = REVENUE_STREAM_DATA.property + REVENUE_STREAM_DATA.vehicle;

  const propertyPercent = (REVENUE_STREAM_DATA.property / total) * 100;

  const vehiclePercent = (REVENUE_STREAM_DATA.vehicle / total) * 100;

  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Revenue by Stream</Typography>

        <Typography variant="body2" color="text.secondary">
          Property income vs vehicle income
        </Typography>

        <Stack spacing={3} sx={{ mt: 4 }}>
          <RevenueStreamItem title="Property Income" value={REVENUE_STREAM_DATA.property} percent={propertyPercent} icon="solar:buildings-2-bold" color="info" />

          <RevenueStreamItem title="Vehicle Income" value={REVENUE_STREAM_DATA.vehicle} percent={vehiclePercent} icon="solar:garage-bold" color="warning" />
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">
            Total Revenue
          </Typography>

          <Typography variant="h6">{formatCurrency(total)}</Typography>
        </Stack>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

function RevenueStreamItem({ title, value, percent, icon, color }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: `${color}.lighter`,
          color: `${color}.main`,
        }}
      >
        <Iconify icon={icon} width={22} />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="subtitle2">{title}</Typography>

          <Typography variant="subtitle2">{formatCurrency(value)}</Typography>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={percent}
          color={color}
          sx={{
            mt: 1,
            height: 7,
            borderRadius: 1,
          }}
        />

        <Typography variant="caption" color="text.secondary">
          {percent.toFixed(1)}% of total revenue
        </Typography>
      </Box>
    </Stack>
  );
}
