import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';

import { Chart, useChart } from 'src/components/chart';

import { AppModuleLink } from '../app-module-link';
import { LOSS_TRENDS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// Cancellations, refunds and disputes as a share of bookings. All three
// falling is the healthy direction, so the deltas are coloured the other
// way round to the revenue cards.
// ----------------------------------------------------------------------

const METRICS = [
  { key: 'cancellationRate', label: 'Cancellations', color: 'warning' },
  { key: 'refundRate', label: 'Refunds', color: 'info' },
  { key: 'disputeRate', label: 'Disputes', color: 'error' },
];

export function LossTrendsCard({ sx, ...other }) {
  const theme = useTheme();

  const options = useChart({
    colors: [theme.palette.warning.main, theme.palette.info.main, theme.palette.error.main],
    stroke: { width: 3, curve: 'smooth' },
    xaxis: { categories: LOSS_TRENDS.categories },
    yaxis: { labels: { formatter: (value) => `${value}%` } },
    tooltip: { shared: true, y: { formatter: (value) => `${value}% of bookings` } },
    legend: { show: true },
  });

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Cancellation, Refund & Dispute Trends"
        subheader="As a share of bookings — down is the healthy direction"
        action={<AppModuleLink href={paths.superAdminDashboard.payout} label="Payout Authority" />}
      />

      <Stack direction="row" spacing={4} sx={{ px: 3, pt: 3 }}>
        {METRICS.map((metric) => {
          const current = LOSS_TRENDS.current[metric.key];
          const previous = LOSS_TRENDS.previous[metric.key];
          const change = current - previous;

          return (
            <Box key={metric.key}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {metric.label}
              </Typography>

              <Typography variant="h5">{current}%</Typography>

              {/* Falling is good here, so a negative change is the green one */}
              <Typography variant="caption" color={change <= 0 ? 'success.main' : 'error.main'}>
                {change > 0 ? '+' : ''}
                {change.toFixed(1)} pts
              </Typography>
            </Box>
          );
        })}
      </Stack>

      <Chart type="line" series={LOSS_TRENDS.series} options={options} height={260} sx={{ py: 2, pl: 1, pr: 2.5 }} />

      <Box sx={{ px: 3, pb: 3 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
          Why bookings fell through
        </Typography>

        <Stack spacing={1.5}>
          {LOSS_TRENDS.topReasons.map((reason) => (
            <Box key={reason.reason}>
              <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
                <span>{reason.reason}</span>
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {reason.share}%
                </Box>
              </Stack>

              <LinearProgress variant="determinate" value={reason.share} color="warning" sx={{ height: 6, borderRadius: 1 }} />
            </Box>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
