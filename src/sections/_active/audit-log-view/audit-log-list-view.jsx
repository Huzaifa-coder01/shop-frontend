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

import { AuditLogDetailModal } from './components/audit-log-detail-modal';
import { AUDIT_LOG_FILTER_FIELDS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './audit-log-config';
import { AuditLogTableRow } from './audit-log-table-row';
import { AUDIT_LOG_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(log, filterState) {
  if (filterState.actorRole !== 'all' && log.actorRole !== filterState.actorRole) return false;

  // if (filterState.targetType !== 'all' && log.targetType !== filterState.targetType) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${log.actor} ${log.actionType} ${log.targetLabel}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(log.timestamp).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(log.timestamp).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate over AUDIT_LOG_DUMMY_DATA, mirroring the
// Disputes/Compliance modules' pattern so this rewires to a real
// audit-log-api + useDataTable later without a rewrite. Read-only —
// there is no add/edit/delete, matching the "immutable record" definition.
// ----------------------------------------------------------------------

export function AuditLogListView() {
  const table = useTable({ defaultOrderBy: 'timestamp', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedLog, setSelectedLog] = useState(null);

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

  const filteredData = useMemo(() => AUDIT_LOG_DUMMY_DATA.filter((log) => matchesFilters(log, filters.state)), [filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const roleCounts = useMemo(() => {
    const counts = {};
    AUDIT_LOG_DUMMY_DATA.forEach((log) => {
      counts[log.actorRole] = (counts[log.actorRole] || 0) + 1;
    });
    return counts;
  }, []);

  const getRoleCount = useCallback((value) => (value === 'all' ? AUDIT_LOG_DUMMY_DATA.length : roleCounts[value] || 0), [roleCounts]);

  const roleFilterField = useMemo(() => AUDIT_LOG_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => AUDIT_LOG_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      // if (field.key === 'targetType' && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedLog(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Audit Log" links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Audit Log' }]} sx={{ mb: { xs: 3, md: 5 } }} />

        <Card>
          <StatusTabsFilterWrapper filterField={roleFilterField} value={filters.state.actorRole} onChange={handleFilterChange} getCount={getRoleCount} />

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
                  {!isLoading && paginatedData.map((row, index) => <AuditLogTableRow key={row.id} row={row} serialNumber={table.page * table.rowsPerPage + index + 1} onViewRow={() => handleViewRow(row)} />)}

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

      <AuditLogDetailModal log={selectedLog} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
