import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PayoutBatchesTable } from './components/payout-batches-table';
import { PayoutKpiRow } from './components/payout-kpi-row';
import { computeKpis, filterByDateRange, getPeriodRange, MOCK_PAYOUTS, PAYOUT_TODAY } from './mocks/mock-data';
import { ExportSingleReportButton } from '../revenue-report-view/components/export-report-button-new';

// ----------------------------------------------------------------------

const RANGE_OPTIONS = [
  { value: 30, label: 'Last 30 days' },
  { value: 60, label: 'Last 60 days' },
  { value: 90, label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
];

// ----------------------------------------------------------------------
// Payout is a read-only "Financial Report" per the SRS glossary — a
// summary of payouts, interchange, and fee data for a selected period,
// used by Finance for reconciliation. There is no admin-triggerable
// payout action here on purpose: refunds go through the Stripe Refund
// API only, and Spiltz never initiates a manual bank payout (SRS
// exclusion) — this page reports on settlements Stripe already made.
// ----------------------------------------------------------------------

export function PayoutView() {
  const [range, setRange] = useState(90);
  const [customStart, setCustomStart] = useState(PAYOUT_TODAY.subtract(89, 'day'));
  const [customEnd, setCustomEnd] = useState(PAYOUT_TODAY);

  const currentRange = useMemo(() => {
    if (range === 'custom') {
      return { start: customStart.startOf('day'), end: customEnd.endOf('day') };
    }
    return getPeriodRange(range);
  }, [range, customStart, customEnd]);

  const filteredPayouts = useMemo(() => filterByDateRange(MOCK_PAYOUTS, currentRange.start, currentRange.end), [currentRange]);

  const sortedPayouts = useMemo(() => [...filteredPayouts].sort((a, b) => dayjs(b.payoutDate).valueOf() - dayjs(a.payoutDate).valueOf()), [filteredPayouts]);

  const kpis = useMemo(() => computeKpis(filteredPayouts), [filteredPayouts]);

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
          heading="Payout"
          links={[{ name: 'Admin Dashboard', href: paths.superAdminDashboard.root }, { name: 'Fees & Revenue', href: paths.superAdminDashboard.feesRevenue.root }, { name: 'Payout' }]}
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
              <DatePicker label="From" value={customStart} onChange={(newValue) => newValue && setCustomStart(newValue)} slotProps={{ textField: { size: 'small' } }} sx={{ maxWidth: { xs: 1, sm: 170 } }} />

              <DatePicker label="To" value={customEnd} onChange={(newValue) => newValue && setCustomEnd(newValue)} slotProps={{ textField: { size: 'small' } }} sx={{ maxWidth: { xs: 1, sm: 170 } }} />
            </>
          )}

          {/* <ExportReportButton /> */}
          <ExportSingleReportButton />
        </Stack>
      </Box>

      <PayoutKpiRow kpis={kpis} />

      <PayoutBatchesTable title="Payout batches" subheader="Stripe settlements to New Insaf's bank account — gross fee revenue less interchange and processing fees" rows={sortedPayouts} />
    </Box>
  );
}
