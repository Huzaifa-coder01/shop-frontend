import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { fShortenNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';
import { Iconify } from 'src/components/iconify';

import { AppModuleLink } from '../app-module-link';
import { SUPPLY_GROWTH } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------
// Supply is the other half of a marketplace. Each tile links to the
// module that owns that side of it, so a number leads somewhere.
// ----------------------------------------------------------------------

const TILES = [
  { key: 'owners', label: 'Owners', icon: 'solar:users-group-rounded-bold', color: 'primary', href: paths.superAdminDashboard.propertyOwners },
  { key: 'listings', label: 'Listings', icon: 'solar:home-2-bold', color: 'success', href: paths.superAdminDashboard.propertyOwners },
  { key: 'vehicles', label: 'Vehicles', icon: 'solar:bus-bold', color: 'info', href: paths.superAdminDashboard.drivers },
  { key: 'drivers', label: 'Drivers', icon: 'solar:user-id-bold', color: 'warning', href: paths.superAdminDashboard.drivers },
];

export function SupplyGrowthCard({ sx, ...other }) {
  const theme = useTheme();

  const options = useChart({
    colors: [theme.palette.primary.main, theme.palette.success.main, theme.palette.info.main, theme.palette.warning.main],
    stroke: { width: 3, curve: 'smooth' },
    xaxis: { categories: SUPPLY_GROWTH.categories },
    yaxis: { labels: { formatter: (value) => fShortenNumber(value) } },
    tooltip: { shared: true, y: { formatter: (value) => fShortenNumber(value) } },
    legend: { show: true },
  });

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Supply Growth"
        subheader="Owners, listings, vehicles and drivers on the platform"
        action={<AppModuleLink label="Property Owners" />}
      />

      <Grid container spacing={2} sx={{ px: 3, pt: 3 }}>
        {TILES.map((tile) => {
          const current = SUPPLY_GROWTH.current[tile.key];
          const previous = SUPPLY_GROWTH.previous[tile.key];
          const growth = previous ? ((current - previous) / previous) * 100 : 0;

          return (
            <Grid key={tile.key} xs={6} sm={3}>
              <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral', height: 1 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Box sx={{ color: `${tile.color}.main`, display: 'inline-flex' }}>
                    <Iconify icon={tile.icon} width={20} />
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    {tile.label}
                  </Typography>
                </Stack>

                <Typography variant="h5">{fShortenNumber(current)}</Typography>

                <Typography variant="caption" color={growth >= 0 ? 'success.main' : 'error.main'}>
                  {growth >= 0 ? '+' : ''}
                  {growth.toFixed(1)}% this month
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      <Chart type="line" series={SUPPLY_GROWTH.series} options={options} height={280} sx={{ py: 2.5, pl: 1, pr: 2.5 }} />
    </Card>
  );
}
