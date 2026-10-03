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

import { AuditTrailDetailModal } from './components/audit-trail-detail-modal';
import { DEFAULT_DENSE, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './audit-trail-config';
import { AuditTrailTableRow } from './audit-trail-table-row';
import { AUDIT_FILTER_FIELDS, DEFAULT_AUDIT_FILTERS, MODULE_LABEL, SEVERITY_OPTIONS } from '../admin-users-view/admin-users-config';
import { getAdmins, getAuditTrail, getRoles } from '../admin-users-view/mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFilters(log, filterState, adminById) {
  if (filterState.admin !== 'all' && log.actorId !== filterState.admin) return false;
  if (filterState.module !== 'all' && log.module !== filterState.module) return false;
  if (filterState.severity !== 'all' && log.severity !== filterState.severity) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${log.action} ${log.target} ${adminById[log.actorId]?.name ?? ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(log.timestamp).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(log.timestamp).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Normalize the shared Admins & Roles audit trail to this view's row shape.
// ----------------------------------------------------------------------

export function AuditTrailListView() {
  const table = useTable({ defaultOrderBy: 'timestamp', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_AUDIT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedLog, setSelectedLog] = useState(null);
  const admins = useMemo(() => getAdmins(), []);
  const adminById = useMemo(() => Object.fromEntries(admins.map((admin) => [admin.id, admin])), [admins]);

  const auditData = useMemo(() => {
    const adminById = Object.fromEntries(getAdmins().map((admin) => [admin.id, admin]));
    const roleById = Object.fromEntries(getRoles().map((role) => [role.id, role]));

    return getAuditTrail().map((entry) => {
      const admin = adminById[entry.actorId];
      const actorRole = roleById[admin?.roleId]?.name ?? (entry.actorId === 'System' ? 'System' : 'Unknown');
      const targetType = MODULE_LABEL[entry.module] ?? entry.module;

      return {
        ...entry,
        actor: admin?.name ?? entry.actorId,
        actorRole,
        actionType: entry.action,
        targetType,
        targetId: entry.subjectId ?? entry.target,
        targetLabel: entry.target,
        ipAddress: entry.ip,
        details: `${entry.action} in ${targetType}: ${entry.target}`,
      };
    });
  }, []);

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
      filters.setField(key, DEFAULT_AUDIT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const filteredData = useMemo(() => auditData.filter((log) => matchesFilters(log, filters.state, adminById)), [auditData, filters.state, adminById]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const severityFilterField = useMemo(() => ({ key: 'severity', type: 'status', options: SEVERITY_OPTIONS }), []);
  const severityCounts = useMemo(() => {
    const counts = {};
    auditData.forEach((log) => {
      counts[log.severity] = (counts[log.severity] || 0) + 1;
    });
    return counts;
  }, [auditData]);
  const getSeverityCount = useCallback((value) => (value === 'all' ? auditData.length : severityCounts[value] || 0), [auditData.length, severityCounts]);

  const toolbarFilterFields = useMemo(() => AUDIT_FILTER_FIELDS.filter((field) => field.key !== 'admin' && field.key !== 'severity'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key !== 'search' && field.key !== 'dateRange' && field.key !== 'severity' && value !== 'all') list.push({ ...field, value, isActive: true });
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
        <CustomBreadcrumbs heading="Audit Trail" links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Audit Trail' }]} sx={{ mb: { xs: 3, md: 5 } }} />

        <Card>
          <StatusTabsFilterWrapper filterField={severityFilterField} value={filters.state.severity} onChange={handleFilterChange} getCount={getSeverityCount} />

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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1100 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={paginatedData.length}
                  onSort={ENABLE_SORTING ? table.onSort : undefined}
                />

                <TableBody>
                  {!isLoading && paginatedData.map((row) => <AuditTrailTableRow key={row.id} row={row} onViewRow={() => handleViewRow(row)} />)}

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

      <AuditTrailDetailModal log={selectedLog} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
