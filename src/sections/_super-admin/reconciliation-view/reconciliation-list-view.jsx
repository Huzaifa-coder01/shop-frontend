import dayjs from 'dayjs';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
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

import { toast } from 'src/components/snackbar';
import { ReconciliationDetailModal } from './components/reconciliation-detail-modal';
import { RECONCILIATION_FILTER_FIELDS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './reconciliation-config';
import { ReconciliationTableRow } from './reconciliation-table-row';
import { RECONCILIATION_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(run, filterState) {
  if (filterState.status !== 'all' && run.status !== filterState.status) return false;

  if (filterState.gateway !== 'all' && run.gateway !== filterState.gateway) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${run.id} ${run.gateway} ${run.reference}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(run.timestamp).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(run.timestamp).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate over RECONCILIATION_DUMMY_DATA, mirroring
// the Disputes/Compliance modules' pattern so this rewires to a real
// reconciliation-api + useDataTable later without a rewrite. A completed
// run is a record, so the only write is closing an open variance.
// ----------------------------------------------------------------------

export function ReconciliationListView() {
  const table = useTable({ defaultOrderBy: 'timestamp', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedRun, setSelectedRun] = useState(null);

  // Held locally so resolving a run updates the row straight away
  const [runs, setRuns] = useState(RECONCILIATION_DUMMY_DATA);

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

  const filteredData = useMemo(() => runs.filter((run) => matchesFilters(run, filters.state)), [runs, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    runs.forEach((run) => {
      counts[run.status] = (counts[run.status] || 0) + 1;
    });
    return counts;
  }, [runs]);

  const getStatusCount = useCallback((value) => (value === 'all' ? runs.length : statusCounts[value] || 0), [runs, statusCounts]);

  const statusFilterField = useMemo(() => RECONCILIATION_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => RECONCILIATION_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'gateway' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedRun(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleResolveRow = useCallback((row) => {
    setRuns((current) => current.map((run) => (run.id === row.id ? { ...run, status: 'Resolved' } : run)));
    toast.success(`${row.id} marked resolved`);
  }, []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Reconciliation"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Reconciliation' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1300 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={paginatedData.length}
                  onSort={ENABLE_SORTING ? table.onSort : undefined}
                />

                <TableBody>
                  {!isLoading &&
                    paginatedData.map((row, index) => (
                      <ReconciliationTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onResolveRow={() => handleResolveRow(row)}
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
      </Box>

      <ReconciliationDetailModal run={selectedRun} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
