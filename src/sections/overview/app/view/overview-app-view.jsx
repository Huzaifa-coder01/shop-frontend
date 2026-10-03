import { useCallback, useState } from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';

import { DASHBOARD_KPIS, TOP_LISTINGS, TOP_OWNERS, TOP_CITIES } from '../mocks/mock-data';

import { AppGreeting } from '../app-greeting';
import { AppKpiCard } from '../app-kpi-card';
import { AppRevenueChart } from '../app-revenue-chart';
import { AppRevenueStream } from '../app-revenue-stream';
import { AppOccupancy } from '../app-occupancy';
import { AppBookingFunnel } from '../app-booking-funnel';
import { AppPerformanceTable } from '../app-performance-table';
import { AppCancellationRefund } from '../app-cancellation-refund';
import { AppUserGrowth } from '../app-user-growth';
import { AppOperationsMap } from '../app-operations-map';
import { AppExport } from '../app-export';

export function OverviewAppView() {
  const [dateRange, setDateRange] = useState('Last 30 days');

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);

    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  }, []);

  return (
    <DashboardContent maxWidth="xl">
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{
          xs: 'flex-start',
          md: 'center',
        }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <AppGreeting />

        <Stack direction="row" spacing={1}>
          <Select size="small" value={dateRange} onChange={(event) => setDateRange(event.target.value)}>
            <MenuItem value="Today">Today</MenuItem>

            <MenuItem value="Last 7 days">Last 7 days</MenuItem>

            <MenuItem value="Last 30 days">Last 30 days</MenuItem>

            <MenuItem value="Last 90 days">Last 90 days</MenuItem>

            <MenuItem value="Custom range">Custom range</MenuItem>
          </Select>

          <Tooltip title="Refresh dashboard">
            <span>
              <IconButton onClick={handleRefresh} disabled={isRefreshing}>
                <Iconify
                  icon="solar:refresh-bold"
                  sx={{
                    animation: isRefreshing ? 'spin 1s linear infinite' : 'none',

                    '@keyframes spin': {
                      from: {
                        transform: 'rotate(0deg)',
                      },
                      to: {
                        transform: 'rotate(360deg)',
                      },
                    },
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </Stack>

      <Grid container spacing={{ xs: 2, md: 3 }}>
        {DASHBOARD_KPIS.map((item) => (
          <Grid key={item.title} xs={12} sm={6} md={3}>
            <AppKpiCard item={item} />
          </Grid>
        ))}

        <Grid xs={12} lg={8}>
          <AppRevenueChart />
        </Grid>

        <Grid xs={12} lg={4}>
          <AppRevenueStream />
        </Grid>

        <Grid xs={12} md={5} lg={4}>
          <AppOccupancy />
        </Grid>

        <Grid xs={12} md={7} lg={8}>
          <AppBookingFunnel />
        </Grid>

        <Grid xs={12} lg={7}>
          <AppPerformanceTable title="Top Performing Listings" subtitle="Listings ranked by bookings and revenue" data={TOP_LISTINGS} type="listing" />
        </Grid>

        <Grid xs={12} lg={5}>
          <AppPerformanceTable title="Top Performing Owners" subtitle="Owners generating the highest revenue" data={TOP_OWNERS} type="owner" />
        </Grid>

        <Grid xs={12} md={6}>
          <AppPerformanceTable title="Top Performing Cities" subtitle="Highest performing booking locations" data={TOP_CITIES} type="city" />
        </Grid>

        <Grid xs={12} md={6}>
          <AppCancellationRefund />
        </Grid>

        <Grid xs={12}>
          <AppUserGrowth />
        </Grid>

        <Grid xs={12}>
          <AppOperationsMap />
        </Grid>

        <Grid xs={12}>
          <AppExport />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
