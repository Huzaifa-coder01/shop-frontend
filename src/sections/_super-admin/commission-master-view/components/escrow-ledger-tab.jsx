import { useCallback, useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { useSetState } from 'src/hooks/use-set-state';
import { fDateTime } from 'src/utils/format-time';

import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

import { fUsd } from '../commission-master-config';
import { ESCROW_LEDGER } from '../mocks/mock-finance';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'id', label: 'Entry', minWidth: 130 },
  { id: 'date', label: 'Date', minWidth: 170 },
  { id: 'booking', label: 'Booking', minWidth: 120 },
  { id: 'city', label: 'City', minWidth: 120 },
  { id: 'category', label: 'Category' },
  { id: 'type', label: 'Movement', minWidth: 130 },
  { id: 'gross', label: 'Gross', align: 'right', minWidth: 110 },
  { id: 'commission', label: 'Commission', align: 'right', minWidth: 120 },
  { id: 'net', label: 'Net to owner', align: 'right', minWidth: 130 },
  { id: 'gateway', label: 'Gateway', minWidth: 110 },
];

const TYPE_COLOR = { Hold: 'info', Release: 'success', Refund: 'warning', Chargeback: 'error' };

const CITY_OPTIONS = [{ value: 'all', label: 'All cities' }, ...[...new Set(ESCROW_LEDGER.map((row) => row.city))].map((city) => ({ value: city, label: city }))];

const FILTER_FIELDS = [
  createFilterField.search({ placeholder: 'Search entry or booking reference...', size: 'small' }),
  createFilterField.select({ key: 'city', label: 'City', options: CITY_OPTIONS, size: 'small' }),
  createFilterField.select({
    key: 'category',
    label: 'Category',
    options: [
      { value: 'all', label: 'All categories' },
      { value: 'Stays', label: 'Stays' },
      { value: 'Cars', label: 'Cars' },
      { value: 'Combo', label: 'Combo' },
    ],
    size: 'small',
  }),
  createFilterField.select({
    key: 'type',
    label: 'Movement',
    options: [
      { value: 'all', label: 'All movements' },
      { value: 'Hold', label: 'Hold' },
      { value: 'Release', label: 'Release' },
      { value: 'Refund', label: 'Refund' },
      { value: 'Chargeback', label: 'Chargeback' },
    ],
    size: 'small',
  }),
];

const DEFAULT_FILTERS = FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

function matchesFilters(row, state) {
  if (state.city !== 'all' && row.city !== state.city) return false;
  if (state.category !== 'all' && row.category !== state.category) return false;
  if (state.type !== 'all' && row.type !== state.type) return false;

  if (state.search) {
    const haystack = `${row.id} ${row.bookingRef}`.toLowerCase();
    if (!haystack.includes(state.search.toLowerCase())) return false;
  }

  return true;
}

// ----------------------------------------------------------------------

export function EscrowLedgerTab() {
  const table = useTable({ defaultRowsPerPage: 10, defaultDense: true });
  const filters = useSetState(DEFAULT_FILTERS);

  const filtered = useMemo(() => ESCROW_LEDGER.filter((row) => matchesFilters(row, filters.state)), [filters.state]);

  const paginated = useMemo(() => filtered.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage), [filtered, table.page, table.rowsPerPage]);

  const totals = useMemo(
    () =>
      ESCROW_LEDGER.reduce(
        (acc, row) => {
          if (row.type === 'Hold') acc.inEscrow += row.gross;
          if (row.type === 'Release') acc.released += row.gross;
          if (row.type === 'Refund') acc.refunded += Math.abs(row.gross);
          if (row.type === 'Chargeback') acc.disputed += Math.abs(row.gross);
          return acc;
        },
        { inEscrow: 0, released: 0, refunded: 0, disputed: 0 }
      ),
    []
  );

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleRemoveFilter = useCallback(
    (key) => {
      filters.setField(key, DEFAULT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const activeFilters = useMemo(
    () =>
      FILTER_FIELDS.filter((field) => (field.key === 'search' ? Boolean(filters.state.search) : filters.state[field.key] !== 'all')).map((field) => ({
        ...field,
        value: filters.state[field.key],
        isActive: true,
      })),
    [filters.state]
  );

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Held in escrow', total: totals.inEscrow, format: 'currency', icon: 'solar:lock-bold', color: 'info' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Released to owners', total: totals.released, format: 'currency', icon: 'solar:hand-money-bold', color: 'success' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'Refunded', total: totals.refunded, format: 'currency', icon: 'solar:restart-bold', color: 'warning' }} />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <AppKpiCard item={{ title: 'In Dispute', total: totals.disputed, format: 'currency', icon: 'solar:card-recive-bold', color: 'error' }} />
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Master Escrow Ledger" subheader="Every movement across all cities and categories" sx={{ mb: 1 }} />

          <FlexibleTableToolbar filterFields={FILTER_FIELDS} filterValues={filters.state} onFilterChange={handleFilterChange} />

          {filters.canReset && (
            <FlexibleTableFiltersResult
              activeFilters={activeFilters}
              totalResults={filtered.length}
              onResetFilters={handleResetFilters}
              onRemoveFilter={handleRemoveFilter}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Scrollbar>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1200 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} rowCount={paginated.length} />

              <TableBody>
                {paginated.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell sx={{ typography: 'subtitle2', whiteSpace: 'nowrap' }}>{row.id}</TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDateTime(row.date)}</TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.bookingRef}</TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.city}</TableCell>

                    <TableCell>{row.category}</TableCell>

                    <TableCell>
                      <Label variant="soft" color={TYPE_COLOR[row.type] || 'default'}>
                        {row.type}
                      </Label>
                    </TableCell>

                    <TableCell align="right" sx={{ whiteSpace: 'nowrap', color: row.gross < 0 ? 'error.main' : 'text.primary' }}>
                      {fUsd(row.gross)}
                    </TableCell>

                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      {fUsd(row.commission)}
                    </TableCell>

                    <TableCell align="right" sx={{ whiteSpace: 'nowrap', typography: 'subtitle2' }}>
                      {fUsd(row.netToOwner)}
                    </TableCell>

                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Box sx={{ typography: 'body2', color: 'text.secondary' }}>{row.gateway}</Box>
                    </TableCell>
                  </TableRow>
                ))}

                <TableNoData notFound={paginated.length === 0} />
              </TableBody>
            </Table>
          </Scrollbar>

          <TablePaginationCustom
            page={table.page}
            dense={table.dense}
            count={filtered.length}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
      </Grid>
    </Grid>
  );
}
