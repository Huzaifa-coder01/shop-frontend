import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { CANCELLATION_REFUND_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

// ----------------------------------------------------------------------

export function AppCancellationRefund() {
  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Cancellation & Refund Monitoring</Typography>

        <Typography variant="body2" color="text.secondary">
          Track booking cancellations and refunds
        </Typography>

        <Stack spacing={3} sx={{ mt: 4 }}>
          <RateItem
            title="Cancellation Rate"
            value={CANCELLATION_REFUND_DATA.cancellationRate}
            target={CANCELLATION_REFUND_DATA.cancellationTarget}
            icon="solar:close-circle-bold"
            color="error"
          />

          <RateItem title="Refund Rate" value={CANCELLATION_REFUND_DATA.refundRate} target={CANCELLATION_REFUND_DATA.refundTarget} icon="solar:restart-bold" color="warning" />

          <RateItem
            title="Completed Booking Rate"
            value={CANCELLATION_REFUND_DATA.completedRate}
            target={CANCELLATION_REFUND_DATA.completedTarget}
            icon="solar:check-circle-bold"
            color="success"
          />
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Cancelled
            </Typography>

            <Typography variant="h6">{CANCELLATION_REFUND_DATA.cancelledBookings}</Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Refunded
            </Typography>

            <Typography variant="h6">{CANCELLATION_REFUND_DATA.refundedBookings}</Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Refund Amount
            </Typography>

            <Typography variant="h6">{formatCurrency(CANCELLATION_REFUND_DATA.refundAmount)}</Typography>
          </Box>
        </Stack>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

function RateItem({ title, value, target, icon, color }) {
  const isGood = value <= target;

  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Iconify icon={icon} width={25} />

      <Box sx={{ flex: 1 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2">{title}</Typography>

          <Typography variant="subtitle2">{value}%</Typography>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={Math.min((value / Math.max(target, 1)) * 100, 100)}
          color={isGood ? 'success' : color}
          sx={{
            mt: 1,
            height: 7,
            borderRadius: 1,
          }}
        />

        <Typography variant="caption" color="text.secondary">
          Target: {target}%
        </Typography>
      </Box>
    </Stack>
  );
}
