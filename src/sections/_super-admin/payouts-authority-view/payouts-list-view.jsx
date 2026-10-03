import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import dayjs from 'dayjs';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Scrollbar } from 'src/components/scrollbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { applySorting } from 'src/utils/table-utils';

import { toast } from 'src/components/snackbar';
import { PayoutDetailModal } from './components/payout-detail-modal';
import { MOCK_PAYOUTS } from './mocks/mockPayouts';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD, PAYOUT_FILTER_FIELDS } from './payouts-config';
import { PayoutTableRow } from './payouts-table-row';

// ----------------------------------------------------------------------

function matchesFilters(payout, filterState) {
  if (filterState.type !== 'all' && payout.type !== filterState.type) return false;

  if (filterState.status?.length && !filterState.status.includes(payout.status)) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${payout.id} ${payout.title} ${payout.ownerName || payout.initiatedByName || ''} ${payout.category || ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(payout.createdAt).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(payout.createdAt).isAfter(dayjs(endDate).endOf('day'))) return false;

  const { min, max } = filterState.amountRange || {};
  if (min !== '' && min != null && payout.totalAmount < min) return false;
  if (max !== '' && max != null && payout.totalAmount > max) return false;

  return true;
}

// Mock-data-only linkage: payouts-view and customers-view were seeded
// independently and use different ID schemes (USR-xxx vs uxxx), so a
// user's own payouts can only be matched by name here. Swap for a
// real userId match once both APIs share the same user identifiers.
function belongsToUser(payout, userName) {
  if (!userName) return true;
  if (payout.ownerName === userName || payout.initiatedByName === userName) return true;
  return (payout.members || []).some((member) => member.name === userName);
}

// ----------------------------------------------------------------------
// Client-side filter/sort/paginate over MOCK_PAYOUTS. Filter state
// shape and handler names deliberately mirror `useDataTable` (filters.state,
// handleFilterChange, table.page/rowsPerPage, etc.) so swapping this view
// over to a real `payouts-api` + useDataTable later is a rewire, not
// a rewrite.
// ----------------------------------------------------------------------

export function PayoutListView({ embedded = false, scopeToUserName = null, hideInitiatedBy = false }) {
  const table = useTable({ defaultOrderBy: 'createdAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedPayout, setSelectedPayment] = useState(null);

  // Held locally so releasing or holding a payout updates the row
  const [payouts, setPayouts] = useState(MOCK_PAYOUTS);

  const scopedPayouts = useMemo(() => (scopeToUserName ? payouts.filter((payout) => belongsToUser(payout, scopeToUserName)) : payouts), [payouts, scopeToUserName]);

  const tableHead = useMemo(() => (hideInitiatedBy ? TABLE_HEAD.filter((head) => head.id !== 'initiatedByName') : TABLE_HEAD), [hideInitiatedBy]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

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

  const filteredData = useMemo(() => scopedPayouts.filter((payout) => matchesFilters(payout, filters.state)), [scopedPayouts, filters.state]);

  const sortedData = useMemo(() => (ENABLE_SORTING ? applySorting(filteredData, table.orderBy, table.order) : filteredData), [filteredData, table.orderBy, table.order]);

  const totalRecords = sortedData.length;

  const paginatedData = useMemo(
    () => sortedData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [sortedData, table.page, table.rowsPerPage]
  );

  const typeCounts = useMemo(() => {
    const counts = {};
    scopedPayouts.forEach((payout) => {
      counts[payout.type] = (counts[payout.type] || 0) + 1;
    });
    return counts;
  }, [scopedPayouts]);

  const getTypeCount = useCallback((value) => (value === 'all' ? scopedPayouts.length : typeCounts[value] || 0), [scopedPayouts, typeCounts]);

  const typeFilterField = useMemo(() => PAYOUT_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => PAYOUT_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'status' && value?.length) list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
      if (field.key === 'amountRange' && (value?.min !== '' || value?.max !== '')) list.push({ ...field, value, isActive: true });
    });

    if (filters.state.type !== 'all') {
      list.push({ ...typeFilterField, value: filters.state.type, isActive: true });
    }

    return list;
  }, [filters.state, toolbarFilterFields, typeFilterField]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedPayment(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  // Decisions are applied to local state so the row reflects them straight
  // away. Swap for the payouts API call once it exists.
  const setRowStatus = useCallback((row, status) => {
    setPayouts((current) => current.map((payout) => (payout.id === row.id ? { ...payout, status } : payout)));
  }, []);

  const handleReleaseRow = useCallback(
    (row) => {
      setRowStatus(row, 'Paid');
      toast.success(`${row.id} released — ${row.ownerName || row.initiatedByName} will be paid`);
    },
    [setRowStatus]
  );

  const handleHoldRow = useCallback(
    (row) => {
      setRowStatus(row, 'On Hold');
      toast.success(`${row.id} put on hold`);
    },
    [setRowStatus]
  );

  const handleRetryRow = useCallback(
    (row) => {
      setRowStatus(row, 'Processing');
      toast.success(`Retry triggered for ${row.id}`);
    },
    [setRowStatus]
  );

  const card = (
    <Card>
      <StatusTabsFilterWrapper filterField={typeFilterField} value={filters.state.type} onChange={handleFilterChange} getCount={getTypeCount} />

      <FlexibleTableToolbar filterFields={toolbarFilterFields} filterValues={filters.state} onFilterChange={handleFilterChange} />

      {filters.canReset && (
        <FlexibleTableFiltersResult
          activeFilters={activeFilters}
          totalResults={totalRecords}
          onResetFilters={handleResetFilters}
          onRemoveFilter={handleRemoveFilter}
          sx={{ p: 2.5, pt: 0 }}
        />
      )}

      <Box sx={{ position: 'relative' }}>
        {isLoading && (
          <LinearProgress
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 9,
            }}
          />
        )}

        <Scrollbar>
          <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: embedded ? 1200 : 1400 }}>
            <TableHeadCustom order={table.order} orderBy={table.orderBy} headLabel={tableHead} rowCount={paginatedData.length} onSort={ENABLE_SORTING ? table.onSort : undefined} />

            <TableBody>
              {!isLoading &&
                paginatedData.map((row, index) => (
                  <PayoutTableRow
                    key={row.id}
                    row={row}
                    serialNumber={table.page * table.rowsPerPage + index + 1}
                    hideInitiatedBy={hideInitiatedBy}
                    onViewRow={() => handleViewRow(row)}
                    onReleaseRow={() => handleReleaseRow(row)}
                    onHoldRow={() => handleHoldRow(row)}
                    onRetryRow={() => handleRetryRow(row)}
                  />
                ))}

              {isLoading && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={table.rowsPerPage} />}

              <TableNoData notFound={!isLoading && paginatedData.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>
      </Box>

      <TablePaginationCustom
        page={table.page}
        dense={table.dense}
        count={totalRecords}
        rowsPerPage={table.rowsPerPage}
        onPageChange={table.onChangePage}
        onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
        onRowsPerPageChange={table.onChangeRowsPerPage}
      />
    </Card>
  );

  if (embedded) {
    return (
      <>
        {card}
        <PayoutDetailModal payout={selectedPayout} open={detailModal.value} onClose={detailModal.onFalse} />
      </>
    );
  }

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Payout Authority"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Payout Authority' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        {card}
      </Box>

      <PayoutDetailModal payout={selectedPayout} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}

PayoutListView.propTypes = {
  // Renders just the Card (no page heading/breadcrumbs/padding) so this
  // can be dropped inside another page's own layout — e.g. a detail-page
  // tab.
  embedded: PropTypes.bool,
  // Scopes the table to payouts where this name is either the
  // initiator or a member. See `belongsToUser` above for the mock-data
  // name-matching caveat.
  scopeToUserName: PropTypes.string,
  hideInitiatedBy: PropTypes.bool,
};
