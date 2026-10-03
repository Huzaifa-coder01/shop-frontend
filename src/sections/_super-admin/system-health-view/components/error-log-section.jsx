import { useCallback, useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { useTabs } from 'src/hooks/use-tabs';
import { fDateTime, fToNow } from 'src/utils/format-time';

import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { CustomTabs } from 'src/components/custom-tabs';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';

import { ERROR_SEVERITIES, SEVERITY_COLOR, fCount, TABLE_MAX_HEIGHT } from '../system-health-config';
import { ERROR_LOGS } from '../mocks/mock-system-health';

const TABLE_HEAD = [
  { id: 'expand', label: '', width: 56 },
  { id: 'severity', label: 'Severity', minWidth: 110 },
  { id: 'message', label: 'Exception', minWidth: 360 },
  { id: 'service', label: 'Service', minWidth: 180 },
  { id: 'env', label: 'Env', minWidth: 110 },
  { id: 'count', label: 'Events', align: 'right', minWidth: 100 },
  { id: 'users', label: 'Users', align: 'right', minWidth: 90 },
  { id: 'lastSeen', label: 'Last seen', align: 'right', minWidth: 130 },
];

const SERVICE_OPTIONS = [{ value: 'all', label: 'All services' }, ...[...new Set(ERROR_LOGS.map((row) => row.service))].map((service) => ({ value: service, label: service }))];

const FILTER_FIELDS = [
  createFilterField.search({ placeholder: 'Search message, type or request id...', size: 'small' }),
  createFilterField.select({ key: 'service', label: 'Service', options: SERVICE_OPTIONS, size: 'small' }),
  createFilterField.select({
    key: 'environment',
    label: 'Environment',
    options: [
      { value: 'all', label: 'All environments' },
      { value: 'production', label: 'Production' },
      { value: 'staging', label: 'Staging' },
    ],
    size: 'small',
  }),
  createFilterField.select({
    key: 'resolved',
    label: 'State',
    options: [
      { value: 'all', label: 'Open and resolved' },
      { value: 'open', label: 'Open only' },
      { value: 'resolved', label: 'Resolved only' },
    ],
    size: 'small',
  }),
];

const DEFAULT_FILTERS = FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

function matchesFilters(row, state, severity) {
  if (severity !== 'all' && row.severity !== severity) return false;
  if (state.service !== 'all' && row.service !== state.service) return false;
  if (state.environment !== 'all' && row.environment !== state.environment) return false;
  if (state.resolved === 'open' && row.resolved) return false;
  if (state.resolved === 'resolved' && !row.resolved) return false;

  if (state.search) {
    const haystack = `${row.message} ${row.type} ${row.requestId ?? ''} ${row.file}`.toLowerCase();
    if (!haystack.includes(state.search.toLowerCase())) return false;
  }

  return true;
}

function ErrorRow({ row }) {
  const expanded = useBoolean();

  return (
    <>
      <TableRow hover>
        <TableCell>
          <IconButton size="small" onClick={expanded.onToggle}>
            <Iconify icon={expanded.value ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} width={18} />
          </IconButton>
        </TableCell>

        <TableCell>
          <Label variant="soft" color={SEVERITY_COLOR[row.severity]}>
            {row.severity}
          </Label>
        </TableCell>

        <TableCell>
          <Typography variant="subtitle2" sx={{ color: row.resolved ? 'text.disabled' : 'text.primary' }}>
            {row.type}
          </Typography>

          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            {row.message}
          </Typography>
        </TableCell>

        <TableCell>{row.service}</TableCell>

        <TableCell>
          <Label variant="soft" color={row.environment === 'production' ? 'default' : 'info'}>
            {row.environment}
          </Label>
        </TableCell>

        <TableCell align="right">{fCount(row.count)}</TableCell>

        <TableCell align="right">{fCount(row.users)}</TableCell>

        <TableCell align="right">
          <Tooltip title={fDateTime(row.lastSeenAt)}>
            <Typography variant="caption" color="text.secondary">
              {fToNow(row.lastSeenAt)}
            </Typography>
          </Tooltip>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell sx={{ py: 0, border: 'none' }} colSpan={TABLE_HEAD.length}>
          <Collapse in={expanded.value} unmountOnExit>
            <Box sx={{ p: 2, my: 1, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
              <Stack spacing={1}>
                <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                  Origin
                  <Box component="span" sx={{ display: 'block', typography: 'body2', color: 'text.primary', fontFamily: 'monospace' }}>
                    {row.file}
                  </Box>
                </Box>

                <Stack direction="row" spacing={4} flexWrap="wrap">
                  <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                    First seen
                    <Box component="span" sx={{ display: 'block', typography: 'body2', color: 'text.primary' }}>
                      {fDateTime(row.firstSeenAt)}
                    </Box>
                  </Box>

                  <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                    Request id
                    <Box component="span" sx={{ display: 'block', typography: 'body2', color: 'text.primary', fontFamily: 'monospace' }}>
                      {row.requestId ?? '—'}
                    </Box>
                  </Box>

                  <Box sx={{ typography: 'caption', color: 'text.secondary' }}>
                    State
                    <Box component="span" sx={{ display: 'block' }}>
                      <Label variant="soft" color={row.resolved ? 'success' : 'warning'}>
                        {row.resolved ? 'Resolved' : 'Open'}
                      </Label>
                    </Box>
                  </Box>
                </Stack>
              </Stack>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export function ErrorLogSection() {
  const table = useTable({ defaultRowsPerPage: 10, defaultDense: true });
  const filters = useSetState(DEFAULT_FILTERS);
  const severity = useTabs('all');

  const filtered = useMemo(() => ERROR_LOGS.filter((row) => matchesFilters(row, filters.state, severity.value)), [filters.state, severity.value]);

  const paginated = useMemo(() => filtered.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage), [filtered, table.page, table.rowsPerPage]);

  const counts = useMemo(
    () =>
      ERROR_SEVERITIES.reduce((acc, item) => {
        acc[item.value] = item.value === 'all' ? ERROR_LOGS.length : ERROR_LOGS.filter((row) => row.severity === item.value).length;
        return acc;
      }, {}),
    []
  );

  const totals = useMemo(
    () => ({
      events: ERROR_LOGS.reduce((sum, row) => sum + row.count, 0),
      fatal: ERROR_LOGS.filter((row) => row.severity === 'Fatal' && !row.resolved).length,
      open: ERROR_LOGS.filter((row) => !row.resolved).length,
      users: ERROR_LOGS.filter((row) => !row.resolved).reduce((sum, row) => sum + row.users, 0),
    }),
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

  const handleSeverityChange = useCallback(
    (event, value) => {
      severity.setValue(value);
      table.onResetPage();
    },
    [severity, table]
  );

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
      <Grid xs={12}>
        <Card>
          <CustomTabs value={severity.value} onChange={handleSeverityChange} sx={{ px: 0 }}>
            {ERROR_SEVERITIES.map((item) => (
              <Tab
                key={item.value}
                value={item.value}
                label={
                  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                    {item.label}
                    <Label variant={severity.value === item.value ? 'filled' : 'soft'} color={item.color}>
                      {counts[item.value]}
                    </Label>
                  </Box>
                }
              />
            ))}
          </CustomTabs>

          <FlexibleTableToolbar filterFields={FILTER_FIELDS} filterValues={filters.state} onFilterChange={handleFilterChange} />

          {filters.canReset && (
            <FlexibleTableFiltersResult
              activeFilters={activeFilters}
              totalResults={filtered.length}
              onRemoveFilter={handleRemoveFilter}
              onResetFilters={handleResetFilters}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Scrollbar sx={{ maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1180 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {paginated.map((row) => (
                  <ErrorRow key={row.id} row={row} />
                ))}

                <TableNoData notFound={!filtered.length} />
              </TableBody>
            </Table>
          </Scrollbar>

          <TablePaginationCustom
            page={table.page}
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
