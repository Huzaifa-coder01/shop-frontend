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
import { toast } from 'src/components/snackbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { DisputeDetailModal } from './components/dispute-detail-modal';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, REVIEW_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './reviews-disputes-config';
import { ReviewsDisputesTableRow } from './reviews-disputes-table-row';
import { DISPUTES_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(dispute, filterState) {
  if (filterState.status !== 'all' && dispute.status !== filterState.status) return false;

  if (filterState.type !== 'all' && dispute.type !== filterState.type) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${dispute.id} ${dispute.transactionId} ${dispute.cardLast4}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(dispute.raisedAt).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(dispute.raisedAt).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate over DISPUTES_DUMMY_DATA, mirroring the
// Funds module's pattern so this rewires to a real disputes-api +
// useDataTable later without a rewrite.
// ----------------------------------------------------------------------

export function ReviewsDisputesListView() {
  const table = useTable({ defaultOrderBy: 'raisedAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedDispute, setSelectedDispute] = useState(null);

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

  const filteredData = useMemo(() => DISPUTES_DUMMY_DATA.filter((dispute) => matchesFilters(dispute, filters.state)), [filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    DISPUTES_DUMMY_DATA.forEach((dispute) => {
      counts[dispute.status] = (counts[dispute.status] || 0) + 1;
    });
    return counts;
  }, []);

  const getStatusCount = useCallback((value) => (value === 'all' ? DISPUTES_DUMMY_DATA.length : statusCounts[value] || 0), [statusCounts]);

  const statusFilterField = useMemo(() => REVIEW_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => REVIEW_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'type' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedDispute(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleSubmitEvidenceRow = useCallback((row) => {
    toast.success(`Evidence submitted for ${row.id}`);
  }, []);

  const handleMarkWonRow = useCallback((row) => {
    toast.success(`${row.id} marked Won`);
  }, []);

  const handleMarkLostRow = useCallback((row) => {
    toast.success(`${row.id} marked Lost`);
  }, []);

  const handleEscalateRow = useCallback((row) => {
    toast.success(`${row.id} escalated to Compliance`);
  }, []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Reviews & Disputes"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Reviews & Disputes' }]}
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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1400 }}>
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
                      <ReviewsDisputesTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onSubmitEvidenceRow={() => handleSubmitEvidenceRow(row)}
                        onMarkWonRow={() => handleMarkWonRow(row)}
                        onMarkLostRow={() => handleMarkLostRow(row)}
                        onEscalateRow={() => handleEscalateRow(row)}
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

      <DisputeDetailModal dispute={selectedDispute} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
