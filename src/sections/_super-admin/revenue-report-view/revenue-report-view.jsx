import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ExportSingleReportButton } from './components/export-report-button-new';
import { RefundImpactPanel } from './components/refund-impact-panel';
import { RevenueByGroupTable } from './components/revenue-by-group-table';
import { RevenueByTypeTable } from './components/revenue-by-type-table';
import { RevenueKpiRow } from './components/revenue-kpi-row';
import { RevenueOverTimeChart } from './components/revenue-over-time-chart';
import {
  MOCK_PAYMENTS,
  REPORT_TODAY,
  aggregateBy,
  computeKpis,
  computeRefundImpact,
  filterByDateRange,
  getComparisonRange,
  getPeriodRange,
  getRevenueOverTimeData,
} from './mocks/mock-data';

const RANGE_OPTIONS = [
  { value: 7, label: 'Last 7 days' },
  { value: 30, label: 'Last 30 days' },
  { value: 90, label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
];

export function RevenueReportView() {
  const [range, setRange] = useState(30);
  const [customStart, setCustomStart] = useState(dayjs('2026-07-06').subtract(29, 'day'));
  const [customEnd, setCustomEnd] = useState(dayjs('2026-07-06'));

  const currentRange = useMemo(() => {
    if (range === 'custom') {
      return { start: customStart.startOf('day'), end: customEnd.endOf('day') };
    }
    return getPeriodRange(range);
  }, [range, customStart, customEnd]);

  const previousRange = useMemo(() => getComparisonRange(currentRange), [currentRange]);

  const currentTransactions = useMemo(() => filterByDateRange(MOCK_PAYMENTS, currentRange.start, currentRange.end), [currentRange]);

  const previousTransactions = useMemo(() => filterByDateRange(MOCK_PAYMENTS, previousRange.start, previousRange.end), [previousRange]);

  const kpis = useMemo(() => computeKpis(currentTransactions, previousTransactions), [currentTransactions, previousTransactions]);

  const byType = useMemo(
    () =>
      aggregateBy(
        currentTransactions,
        (txn) => txn.type,
        (txn) => txn.type
      ),
    [currentTransactions]
  );

  const byGroup = useMemo(
    () =>
      aggregateBy(
        currentTransactions,
        (txn) => txn.groupId,
        (txn) => txn.groupName
      ),
    [currentTransactions]
  );

  const refundImpact = useMemo(() => computeRefundImpact(currentTransactions), [currentTransactions]);

  // The over-time chart always shows the full year to date (Jan through the
  // current month), independent of the "Date range" filter above — that
  // filter scopes the KPIs/tables to a specific reconciliation window, while
  // this chart is a longer-run trend view.
  const chartData = useMemo(() => getRevenueOverTimeData(MOCK_PAYMENTS, 'Monthly', REPORT_TODAY.startOf('year'), REPORT_TODAY), []);

  return (
    <Box sx={{ px: { xs: 2, md: 5 }, py: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        <CustomBreadcrumbs
          heading="Revenue Reports"
          links={[
            { name: 'Admin Dashboard', href: paths.superAdminDashboard.root },
            { name: 'Fees & Revenue', href: paths.superAdminDashboard.feesRevenue.root },
            { name: 'Revenue Reports' },
          ]}
          sx={{ mb: 0 }}
        />

        <Stack direction="row" spacing={1.5} flexWrap="wrap" alignItems="center" justifyContent="flex-end">
          <TextField select size="small" label="Date range" value={range} onChange={(event) => setRange(event.target.value)} sx={{ minWidth: { xs: 1, sm: 170 } }}>
            {RANGE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          {range === 'custom' && (
            <>
              <DatePicker
                label="From"
                value={customStart}
                onChange={(newValue) => newValue && setCustomStart(newValue)}
                slotProps={{ textField: { size: 'small' } }}
                sx={{ maxWidth: { xs: 1, sm: 170 } }}
              />

              <DatePicker
                label="To"
                value={customEnd}
                onChange={(newValue) => newValue && setCustomEnd(newValue)}
                slotProps={{ textField: { size: 'small' } }}
                sx={{ maxWidth: { xs: 1, sm: 170 } }}
              />
            </>
          )}

          <ExportSingleReportButton />
        </Stack>
      </Box>

      <RevenueKpiRow kpis={kpis} />

      <RevenueOverTimeChart title="Revenue over time" subheader="Year to date" data={chartData} />

      <RevenueByTypeTable title="Revenue by transaction type" subheader="Instant Payment / Payment Request / Fund Contribution / Virtual Card Payment" rows={byType} />

      <RevenueByGroupTable title="Revenue by group" subheader="Top groups by fees generated — click a row to view all groups" rows={byGroup} />

      <RefundImpactPanel title="Refunded fee impact" subheader="Gross vs net revenue after refunded fees" data={refundImpact} />
    </Box>
  );
}
