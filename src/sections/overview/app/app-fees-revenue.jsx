import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';

import { fNumber, fPercent } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';
import { Chart, useChart } from 'src/components/chart';

function FeeBar({ label, value, total, color }) {
  const percent = total > 0 ? (value / total) * 100 : 0;

  return (
    <Box sx={{ mb: 2, '&:last-of-type': { mb: 0 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
        <Box sx={{ typography: 'body2' }}>{label}</Box>
        <Box sx={{ typography: 'subtitle2' }}>£{fNumber(value)}</Box>
      </Box>

      <LinearProgress variant="determinate" value={percent} color={color} sx={{ height: 8, borderRadius: 1 }} />
    </Box>
  );
}

export function AppFeesRevenue({ title, subheader, data, ...other }) {
  const theme = useTheme();

  const totalFees = data.instantFees + data.fundFees;
  const isPositive = data.percentChange >= 0;

  const sparklineOptions = useChart({
    chart: { sparkline: { enabled: true } },
    colors: [theme.palette.success.main],
    stroke: { width: 2, curve: 'smooth' },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0 } },
    tooltip: { y: { formatter: (value) => `£${fNumber(value)}` } },
  });

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Box
        sx={{
          px: 3,
          gap: 2,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'flex-end' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Box sx={{ typography: 'h3', mb: 0.5 }}>£{fNumber(data.currentRevenue)}</Box>

          <Box sx={{ gap: 0.5, display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
            <Iconify
              width={20}
              icon={isPositive ? 'solar:double-alt-arrow-up-bold-duotone' : 'solar:double-alt-arrow-down-bold-duotone'}
              sx={{ color: 'success.main', ...(!isPositive && { color: 'error.main' }) }}
            />
            <Box component="span" sx={{ typography: 'subtitle2' }}>
              {isPositive && '+'}
              {fPercent(data.percentChange)}
            </Box>
            <Box component="span" sx={{ typography: 'body2', color: 'text.secondary' }}>
              vs £{fNumber(data.previousRevenue)}
            </Box>
          </Box>
        </Box>

        <Chart type="area" series={[{ name: 'Revenue', data: data.sparkline }]} options={sparklineOptions} width={{ xs: 1, sm: 120 }} height={56} />
      </Box>

      <Divider sx={{ borderStyle: 'dashed', my: 2.5 }} />

      <Box sx={{ px: 3 }}>
        <Box sx={{ typography: 'subtitle2', mb: 2 }}>Revenue by Cars and Property Bookings</Box>

        <FeeBar label="Cars" value={data.instantFees} total={totalFees} color="primary" />
        <FeeBar label="Bookings" value={data.fundFees} total={totalFees} color="warning" />
      </Box>

      <Divider sx={{ borderStyle: 'dashed', mt: 2.5 }} />

      <Box sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ typography: 'body2', color: 'text.secondary' }}>Avg Fee Per Transaction</Box>
        <Box sx={{ typography: 'subtitle1' }}>£{fNumber(data.avgFeePerTransaction)}</Box>
      </Box>
    </Card>
  );
}
