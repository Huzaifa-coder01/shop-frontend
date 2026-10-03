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

import { RiskFlagDetailModal } from './components/risk-flag-detail-modal';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, RISK_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './compliance-risk-config';
import { ComplianceRiskTableRow } from './compliance-risk-table-row';
import { RISK_FLAGS_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(flag, filterState) {
  if (filterState.status !== 'all' && flag.status !== filterState.status) return false;

  if (filterState.entityType !== 'all' && flag.entityType !== filterState.entityType) return false;

  if (filterState.flagType !== 'all' && flag.flagType !== filterState.flagType) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${flag.id} ${flag.entityName}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(flag.triggeredAt).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(flag.triggeredAt).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate over RISK_FLAGS_DUMMY_DATA, mirroring the
// Funds/Disputes modules' pattern so this rewires to a real
// compliance-risk-api + useDataTable later without a rewrite.
// ----------------------------------------------------------------------

export function ComplianceRiskListView() {
  const table = useTable({ defaultOrderBy: 'triggeredAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [flags, setFlags] = useState(RISK_FLAGS_DUMMY_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedFlagId, setSelectedFlagId] = useState(null);

  // Derived from `flags` (not a snapshot) so the detail modal reflects a
  // status change made from its own buttons without needing to reopen it.
  const selectedFlag = useMemo(() => flags.find((flag) => flag.id === selectedFlagId) || null, [flags, selectedFlagId]);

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

  const filteredData = useMemo(() => flags.filter((flag) => matchesFilters(flag, filters.state)), [flags, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    flags.forEach((flag) => {
      counts[flag.status] = (counts[flag.status] || 0) + 1;
    });
    return counts;
  }, [flags]);

  const getStatusCount = useCallback((value) => (value === 'all' ? flags.length : statusCounts[value] || 0), [flags, statusCounts]);

  const statusFilterField = useMemo(() => RISK_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => RISK_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'entityType' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'flagType' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedFlagId(row.id);
      detailModal.onTrue();
    },
    [detailModal]
  );

  // Every transition stamps `reviewedBy` (if not already set) and appends
  // an activity-log entry, mirroring how the seed data itself is shaped.
  const applyTransition = useCallback((id, nextStatus, actionLabel) => {
    setFlags((prev) =>
      prev.map((flag) =>
        flag.id === id
          ? {
              ...flag,
              status: nextStatus,
              reviewedBy: flag.reviewedBy || 'You (Compliance Officer)',
              auditLog: [...flag.auditLog, { action: actionLabel, actor: 'You (Compliance Officer)', timestamp: new Date().toISOString() }],
            }
          : flag
      )
    );
  }, []);

  const handleStartReviewRow = useCallback(
    (row) => {
      applyTransition(row.id, 'Reviewing', 'Picked up for review');
      toast.success(`${row.id} moved to Reviewing`);
    },
    [applyTransition]
  );

  const handleClearRow = useCallback(
    (row) => {
      applyTransition(row.id, 'Cleared', 'Cleared');
      toast.success(`${row.id} cleared`);
    },
    [applyTransition]
  );

  const handleEscalateRow = useCallback(
    (row) => {
      applyTransition(row.id, 'Escalated', 'Escalated');
      toast.success(`${row.id} escalated`);
    },
    [applyTransition]
  );

  const handleSuspendRow = useCallback(
    (row) => {
      applyTransition(row.id, 'Suspended', 'Account suspended pending review');
      toast.success(`Account suspended for ${row.id}`);
    },
    [applyTransition]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Compliance & Risk"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Compliance & Risk' }]}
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
                      <ComplianceRiskTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onStartReviewRow={() => handleStartReviewRow(row)}
                        onClearRow={() => handleClearRow(row)}
                        onEscalateRow={() => handleEscalateRow(row)}
                        onSuspendRow={() => handleSuspendRow(row)}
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

      <RiskFlagDetailModal
        flag={selectedFlag}
        open={detailModal.value}
        onClose={detailModal.onFalse}
        onStartReview={() => handleStartReviewRow(selectedFlag)}
        onClear={() => handleClearRow(selectedFlag)}
        onEscalate={() => handleEscalateRow(selectedFlag)}
        onSuspend={() => handleSuspendRow(selectedFlag)}
      />
    </>
  );
}
