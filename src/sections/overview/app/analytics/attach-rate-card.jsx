import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';

import { Chart, useChart } from 'src/components/chart';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { AppModuleLink } from '../app-module-link';
import { ATTACH_RATE } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// Combo attach rate — the share of stay bookings that also took a car.
// The whole proposition rests on this number, so it gets its own card
// with the target drawn on it rather than being one line in a table.
// ----------------------------------------------------------------------

export function AttachRateCard({ sx, ...other }) {
  const theme = useTheme();

  const change = ATTACH_RATE.current - ATTACH_RATE.previous;
  const toTarget = ATTACH_RATE.target - ATTACH_RATE.current;
  const progress = Math.min(100, (ATTACH_RATE.current / ATTACH_RATE.target) * 100);

  const options = useChart({
    colors: [theme.palette.success.main],
    stroke: { width: 3, curve: 'smooth' },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0 } },
    xaxis: { categories: ATTACH_RATE.categories },
    yaxis: { labels: { formatter: (value) => `${value}%` } },
    tooltip: { y: { formatter: (value) => `${value}% attached` } },
    annotations: {
      yaxis: [
        {
          y: ATTACH_RATE.target,
          borderColor: theme.palette.warning.main,
          strokeDashArray: 4,
          label: {
            text: `Target ${ATTACH_RATE.target}%`,
            style: { background: theme.palette.warning.main, color: theme.palette.common.white },
          },
        },
      ],
    },
  });

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Combo Attach Rate"
        subheader="Share of stay bookings that also took a car — the platform's core health metric"
        action={<AppModuleLink href={paths.superAdminDashboard.cities} label="Cities & Zones" />}
      />

      <Stack direction="row" spacing={3} alignItems="flex-end" sx={{ px: 3, pt: 3 }}>
        <Box>
          <Typography variant="h3">{ATTACH_RATE.current}%</Typography>

          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 0.5 }}>
            <Iconify icon={change >= 0 ? 'eva:trending-up-fill' : 'eva:trending-down-fill'} width={18} sx={{ color: change >= 0 ? 'success.main' : 'error.main' }} />
            <Typography variant="body2" color={change >= 0 ? 'success.main' : 'error.main'}>
              {change >= 0 ? '+' : ''}
              {change.toFixed(1)} pts
            </Typography>
            <Typography variant="body2" color="text.secondary">
              vs last month
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ flexGrow: 1, pb: 0.5 }}>
          <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.5 }}>
            <span>Against target</span>
            <span>{toTarget > 0 ? `${toTarget.toFixed(1)} pts to go` : 'Target met'}</span>
          </Stack>

          <LinearProgress variant="determinate" value={progress} color="success" sx={{ height: 8, borderRadius: 1 }} />
        </Box>
      </Stack>

      <Chart type="area" series={[{ name: 'Attach rate', data: ATTACH_RATE.series }]} options={options} height={220} sx={{ py: 2, pl: 1, pr: 2.5 }} />

      <Box sx={{ px: 3, pb: 3 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          By city
        </Typography>

        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
          {ATTACH_RATE.byCity.map((city) => (
            <Label key={city.name} variant="soft" color={city.rate >= ATTACH_RATE.current ? 'success' : 'default'}>
              {city.name} {city.rate}%
            </Label>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
