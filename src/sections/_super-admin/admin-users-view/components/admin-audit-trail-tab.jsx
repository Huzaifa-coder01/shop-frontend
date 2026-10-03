import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useCallback, useMemo } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { useSetState } from 'src/hooks/use-set-state';

import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';

import { AUDIT_FILTER_FIELDS, DEFAULT_AUDIT_FILTERS, MODULE_LABEL, SEVERITY_COLOR, formatAdminDateTime } from '../admin-users-config';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'timestamp', label: 'Time', minWidth: 170 },
  { id: 'actor', label: 'Administrator', minWidth: 180 },
  { id: 'action', label: 'Action', minWidth: 200 },
  { id: 'module', label: 'Module', minWidth: 130 },
  { id: 'target', label: 'Target', minWidth: 220 },
  { id: 'severity', label: 'Severity' },
  { id: 'ip', label: 'IP Address' },
];

function matchesFilters(entry, state, adminById) {
  if (state.admin !== 'all' && entry.actorId !== state.admin) return false;
  if (state.module !== 'all' && entry.module !== state.module) return false;
  if (state.severity !== 'all' && entry.severity !== state.severity) return false;

  if (state.search) {
    const haystack = `${entry.action} ${entry.target} ${adminById[entry.actorId]?.name ?? ''}`.toLowerCase();
    if (!haystack.includes(state.search.toLowerCase())) return false;
  }

  const { startDate, endDate } = state.dateRange || {};
  const time = dayjs(entry.timestamp);

  if (startDate && time.isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && time.isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

function isFilterActive(field, value) {
  if (field.key === 'search') return Boolean(value);
  if (field.key === 'dateRange') return Boolean(value?.startDate || value?.endDate);
  return value !== 'all';
}

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

function downloadCsv(rows, fileName) {
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => csvCell(row[header])).join(','))].join('\n');

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ----------------------------------------------------------------------

export function AdminAuditTrailTab({
  entries,
  admins,
  roles,
  hideAdminFilter = false,
  title = 'Admin Audit Trail',
  subheader = 'Every privileged action taken by administrators',
  exportFileName = 'admin-audit-trail',
}) {
  const table = useTable({ defaultRowsPerPage: 10, defaultDense: true });
  const filters = useSetState(DEFAULT_AUDIT_FILTERS);

  const adminById = useMemo(() => Object.fromEntries(admins.map((admin) => [admin.id, admin])), [admins]);
  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);

  const filterFields = useMemo(
    () =>
      AUDIT_FILTER_FIELDS.filter((field) => !(hideAdminFilter && field.key === 'admin')).map((field) =>
        field.key === 'admin' ? { ...field, options: [{ value: 'all', label: 'All Administrators' }, ...admins.map((admin) => ({ value: admin.id, label: admin.name }))] } : field
      ),
    [admins, hideAdminFilter]
  );

  const filtered = useMemo(() => entries.filter((entry) => matchesFilters(entry, filters.state, adminById)), [entries, filters.state, adminById]);

  const paginated = useMemo(() => filtered.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage), [filtered, table.page, table.rowsPerPage]);

  const activeFilters = useMemo(
    () => filterFields.filter((field) => isFilterActive(field, filters.state[field.key])).map((field) => ({ ...field, value: filters.state[field.key], isActive: true })),
    [filterFields, filters.state]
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
      filters.setField(key, DEFAULT_AUDIT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const handleExport = () => {
    const rows = filtered.map((entry) => {
      const actor = adminById[entry.actorId];

      return {
        time: formatAdminDateTime(entry.timestamp),
        administrator: actor?.name ?? entry.actorId,
        email: actor?.email ?? '',
        role: roleById[actor?.roleId]?.name ?? '',
        action: entry.action,
        module: MODULE_LABEL[entry.module] ?? entry.module,
        target: entry.target,
        severity: entry.severity,
        ip: entry.ip,
      };
    });

    downloadCsv(rows, `${exportFileName}-${dayjs().format('YYYY-MM-DD')}.csv`);
    toast.success(`Exported ${rows.length} audit entr${rows.length === 1 ? 'y' : 'ies'}`);
  };

  return (
    <Card>
      <CardHeader
        title={title}
        subheader={subheader}
        action={
          <Button variant="outlined" color="inherit" startIcon={<Iconify icon="solar:export-bold" />} disabled={!filtered.length} onClick={handleExport}>
            Export CSV
          </Button>
        }
        sx={{ mb: 1 }}
      />

      <FlexibleTableToolbar filterFields={filterFields} filterValues={filters.state} onFilterChange={handleFilterChange} />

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
        <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1100 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} rowCount={paginated.length} />

          <TableBody>
            {paginated.map((entry) => {
              const actor = adminById[entry.actorId];

              return (
                <TableRow key={entry.id} hover>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatAdminDateTime(entry.timestamp)}</TableCell>

                  <TableCell>
                    <Box sx={{ typography: 'body2' }}>{actor?.name ?? entry.actorId}</Box>
                    <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{roleById[actor?.roleId]?.name}</Box>
                  </TableCell>

                  <TableCell sx={{ typography: 'subtitle2' }}>{entry.action}</TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{MODULE_LABEL[entry.module] ?? entry.module}</TableCell>

                  <TableCell>{entry.target}</TableCell>

                  <TableCell>
                    <Label variant="soft" color={SEVERITY_COLOR[entry.severity] || 'default'}>
                      {entry.severity}
                    </Label>
                  </TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap', fontFamily: 'monospace', color: 'text.secondary' }}>{entry.ip}</TableCell>
                </TableRow>
              );
            })}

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
  );
}

AdminAuditTrailTab.propTypes = {
  entries: PropTypes.array.isRequired,
  admins: PropTypes.array.isRequired,
  roles: PropTypes.array.isRequired,
  hideAdminFilter: PropTypes.bool,
  title: PropTypes.string,
  subheader: PropTypes.string,
  exportFileName: PropTypes.string,
};
