import { useCallback, useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';

import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';

import { getEffectiveCityStatus } from 'src/sections/_super-admin/cities-view/cities-config';
import { getCities, getCountries } from 'src/sections/_super-admin/cities-view/mocks/mock-cities';

import { AppGreeting } from '../app-greeting';

import { fShortenNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';

import { computeMargin, computeMonthTotals, fPct, fUsd, sumMonths, trend } from 'src/sections/_super-admin/commission-master-view/commission-master-config';
import { MONTHLY_REVENUE, REVENUE_FORECAST } from 'src/sections/_super-admin/commission-master-view/mocks/mock-finance';
import { CompositionRow } from '../app-composition-row';

import { paths } from 'src/routes/paths';

import { AppModuleLink } from '../app-module-link';
import { AttachRateCard } from '../analytics/attach-rate-card';
import { CohortRetentionCard } from '../analytics/cohort-retention-card';
import { ConversionFunnelCard } from '../analytics/conversion-funnel-card';
import { DataAccessCard } from '../analytics/data-access-card';
import { ExecutiveKpiRow } from '../analytics/executive-kpi-row';
import { LossTrendsCard } from '../analytics/loss-trends-card';
import { PnlBreakdownCard } from '../analytics/pnl-breakdown-card';
import { RegulatoryPackCard } from '../analytics/regulatory-pack-card';
import { ReportBuilderCard } from '../analytics/report-builder-card';
import { SupplyGrowthCard } from '../analytics/supply-growth-card';
import { UnitEconomicsCard } from '../analytics/unit-economics-card';
import { ATTACH_RATE, LOSS_TRENDS, SUPPLY_GROWTH, UNIT_ECONOMICS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function SuperAdminOverviewAppView() {
  const theme = useTheme();

  const [dateRange, setDateRange] = useState('Last 30 days');

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Derived from the same store the Admins & Roles page writes to
  // Cities & Zones is the source of truth for city numbers
  const allCities = getCities();
  const countryById = Object.fromEntries(getCountries().map((country) => [country.id, country]));

  const cityComparison = allCities
    .map((city) => ({
      id: city.id,
      name: city.name,
      caption: `${city.region || ''}${city.region ? ' · ' : ''}${countryById[city.countryId]?.name ?? ''}`,
      bookings: city.performance?.bookings ?? 0,
      gmv: city.performance?.gmv ?? 0,
      attachRate: city.performance?.attachRate ?? 0,
      commission: city.performance?.commission ?? 0,
      status: getEffectiveCityStatus(city, countryById[city.countryId]),
    }))
    .filter((row) => row.gmv > 0 || row.status === 'Live')
    .sort((a, b) => b.gmv - a.gmv);

  // Finance overview — same derivations that used to live in FinanceOverviewSection
  const months = MONTHLY_REVENUE;
  const currentMonth = months[months.length - 1];
  const previousMonth = months[months.length - 2];

  const currentTotals = computeMonthTotals(currentMonth);
  const previousTotals = computeMonthTotals(previousMonth);

  const takeRate = currentMonth.gmv ? Number(((currentMonth.commission / currentMonth.gmv) * 100).toFixed(1)) : 0;
  const previousTakeRate = previousMonth.gmv ? Number(((previousMonth.commission / previousMonth.gmv) * 100).toFixed(1)) : 0;

  const margin = computeMargin(currentMonth);
  const previousMargin = computeMargin(previousMonth);

  const yearTotals = useMemo(() => sumMonths(months), [months]);
  const financeCategories = months.map((month) => month.month);

  const revenueOptions = useChart({
    chart: { stacked: false },
    colors: [theme.palette.primary.main, theme.palette.success.main],
    stroke: { width: [0, 3], curve: 'smooth' },
    plotOptions: { bar: { columnWidth: '48%' } },
    xaxis: { categories: financeCategories },
    yaxis: [
      { seriesName: 'GMV', labels: { formatter: (value) => fShortenNumber(value) } },
      { opposite: true, seriesName: 'Net revenue', labels: { formatter: (value) => fShortenNumber(value) } },
    ],
    tooltip: { shared: true, intersect: false, y: { formatter: (value) => fUsd(value) } },
    legend: { show: true },
  });

  const marginOptions = useChart({
    colors: [theme.palette.warning.main],
    stroke: { width: 3, curve: 'smooth' },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0 } },
    xaxis: { categories: financeCategories },
    yaxis: { labels: { formatter: (value) => `${value}%` } },
    tooltip: { y: { formatter: (value) => `${value}% margin` } },
  });

  const forecastOptions = useChart({
    colors: [theme.palette.grey[500], theme.palette.primary.main, theme.palette.grey[500]],
    stroke: { width: [1, 3, 1], curve: 'smooth', dashArray: [4, 0, 4] },
    xaxis: { categories: REVENUE_FORECAST.categories },
    yaxis: { labels: { formatter: (value) => fShortenNumber(value) } },
    tooltip: { shared: true, y: { formatter: (value) => fUsd(value) } },
    legend: { show: true },
  });

  // ----------------------------------------------------------------------
  // Everything the configurable KPI row can show, keyed by widget. The row
  // decides which of these are on display; this decides what they say.
  // ----------------------------------------------------------------------
  const ltvCacRatio = UNIT_ECONOMICS.ltv / UNIT_ECONOMICS.cac;
  const previousLtvCac = UNIT_ECONOMICS.previousLtv / UNIT_ECONOMICS.previousCac;

  const kpiValues = {
    gmv: { total: currentMonth.gmv, format: 'currency', percent: trend(currentMonth.gmv, previousMonth.gmv) },
    netRevenue: { total: currentTotals.net, format: 'currency', percent: trend(currentTotals.net, previousTotals.net) },
    takeRate: { total: takeRate, format: 'percent', percent: trend(takeRate, previousTakeRate) },
    margin: { total: margin, format: 'percent', percent: trend(margin, previousMargin) },
    attachRate: { total: ATTACH_RATE.current, format: 'percent', percent: trend(ATTACH_RATE.current, ATTACH_RATE.previous) },
    bookings: { total: cityComparison.reduce((sum, city) => sum + city.bookings, 0) },
    ltvCac: { display: `${ltvCacRatio.toFixed(1)}:1`, percent: trend(ltvCacRatio, previousLtvCac) },
    citiesLive: { total: cityComparison.filter((city) => city.status === 'Live').length },
    supply: { total: SUPPLY_GROWTH.current.listings, percent: trend(SUPPLY_GROWTH.current.listings, SUPPLY_GROWTH.previous.listings) },
    // Falling refunds are good, so the trend is inverted to read green
    refundRate: {
      total: LOSS_TRENDS.current.refundRate,
      format: 'percent',
      percent: trend(LOSS_TRENDS.previous.refundRate, LOSS_TRENDS.current.refundRate),
    },
  };

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);

    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  }, []);

  return (
    <DashboardContent maxWidth="xl">
      {/* Header */}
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

      {/* Configurable KPI widgets — the executive picks what sits up here */}
      <Box sx={{ mb: 4 }}>
        <ExecutiveKpiRow values={kpiValues} />
      </Box>

      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid xs={12} lg={8}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="GMV & Net Revenue"
              subheader="Last 12 months — net revenue is what the platform keeps"
              action={<AppModuleLink href={paths.superAdminDashboard.commission} label="Commission Master" />}
            />
            <Chart
              type="line"
              series={[
                { name: 'GMV', type: 'column', data: months.map((month) => month.gmv) },
                { name: 'Net revenue', type: 'line', data: months.map((month) => computeMonthTotals(month).net) },
              ]}
              options={revenueOptions}
              height={360}
              sx={{ py: 2.5, pl: 1, pr: 2.5 }}
            />
          </Card>
        </Grid>

        <Grid xs={12} lg={4}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="Revenue Composition"
              subheader={`Trailing 12 months · ${fUsd(yearTotals.gmv)} GMV`}
              action={<AppModuleLink href={paths.superAdminDashboard.commission} label="Commission Master" />}
            />
            <Stack spacing={2.5} sx={{ p: 3 }}>
              <Box sx={{ typography: 'overline', color: 'text.secondary' }}>Earned — {fUsd(yearTotals.earned)}</Box>
              <CompositionRow label="Commission" value={yearTotals.commission} total={yearTotals.earned} color="success" icon="solar:sale-bold" />
              <CompositionRow label="Service Fees" value={yearTotals.serviceFees} total={yearTotals.earned} color="info" icon="solar:card-bold" />
              <CompositionRow label="Booking Fees" value={yearTotals.bookingFees} total={yearTotals.earned} color="primary" icon="solar:ticket-bold" />
              <Box sx={{ typography: 'overline', color: 'text.secondary', pt: 1 }}>Costs — {fUsd(yearTotals.costs)}</Box>
              <CompositionRow label="Refunds" value={yearTotals.refunds} total={yearTotals.costs} color="warning" icon="solar:restart-bold" />
              <CompositionRow label="Chargebacks" value={yearTotals.chargebacks} total={yearTotals.costs} color="error" icon="solar:card-recive-bold" />
              <CompositionRow label="Gateway Costs" value={yearTotals.gatewayCost} total={yearTotals.costs} color="secondary" icon="solar:card-transfer-bold" />
              <Stack direction="row" justifyContent="space-between" sx={{ pt: 1, borderTop: (t) => `dashed 1px ${t.vars.palette.divider}` }}>
                <Box sx={{ typography: 'subtitle1' }}>Net Revenue</Box>
                <Box sx={{ typography: 'subtitle1', color: 'success.main' }}>{fUsd(yearTotals.net)}</Box>
              </Stack>
            </Stack>
          </Card>
        </Grid>

        <Grid xs={12} lg={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="Net margin"
              subheader="Net revenue as a share of GMV"
              action={<AppModuleLink href={paths.superAdminDashboard.commission} label="Commission Master" />}
            />
            <Chart
              type="area"
              series={[{ name: 'Margin', data: months.map((month) => computeMargin(month)) }]}
              options={marginOptions}
              height={300}
              sx={{ py: 2.5, pl: 1, pr: 2.5 }}
            />
          </Card>
        </Grid>

        <Grid xs={12} lg={6}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="GMV forecast"
              subheader={`Next 6 months · ${fPct(5.2)} assumed monthly growth`}
              action={<AppModuleLink href={paths.superAdminDashboard.commission} label="Commission Master" />}
            />
            <Chart
              type="line"
              series={[
                { name: 'Low', data: REVENUE_FORECAST.low },
                { name: 'Projected', data: REVENUE_FORECAST.gmv },
                { name: 'High', data: REVENUE_FORECAST.high },
              ]}
              options={forecastOptions}
              height={252}
              sx={{ py: 2, pl: 1, pr: 2.5 }}
            />
            <Box sx={{ px: 3, pb: 3 }}>
              <Alert severity="info" icon={<Iconify icon="solar:info-circle-bold" />}>
                {REVENUE_FORECAST.assumption}
              </Alert>
            </Box>
          </Card>
        </Grid>

        {/* Combo attach rate — the platform's core health metric */}
        <Grid xs={12} lg={6}>
          <AttachRateCard />
        </Grid>

        <Grid xs={12} lg={6}>
          <ConversionFunnelCard />
        </Grid>

        <Grid xs={12}>
          <PnlBreakdownCard />
        </Grid>

        <Grid xs={12} lg={6}>
          <UnitEconomicsCard />
        </Grid>

        <Grid xs={12} lg={6}>
          <CohortRetentionCard />
        </Grid>

        <Grid xs={12} lg={7}>
          <SupplyGrowthCard />
        </Grid>

        <Grid xs={12} lg={5}>
          <LossTrendsCard />
        </Grid>

        <Grid xs={12}>
          <ReportBuilderCard />
        </Grid>

        <Grid xs={12} lg={5}>
          <DataAccessCard />
        </Grid>

        <Grid xs={12} lg={7}>
          <RegulatoryPackCard />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
