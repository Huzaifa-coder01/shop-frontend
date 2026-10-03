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

import { FeatureFlagDetailModal } from './components/feature-flag-detail-modal';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, FEATURE_FLAG_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './feature-flags-config';
import { FeatureFlagsTableRow } from './feature-flags-table-row';
import { setRollout } from './mocks/mock-data';
import { getSettings, runSettingAction } from './mocks/settings-register';

// ----------------------------------------------------------------------

function matchesFilters(item, filterState) {
  if (filterState.type !== 'all' && item.type !== filterState.type) return false;

  if (filterState.state !== 'all' && item.severity !== filterState.state) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${item.id} ${item.name} ${item.subtitle} ${item.scope} ${item.owner ?? ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Feature Flags is one register over several groups of settings, so the
// list re-reads `getSettings()` after every change rather than holding
// its own copy — a toggle, a kill or a publish lands everywhere at once.
// ----------------------------------------------------------------------

export function FeatureFlagsListView() {
  const table = useTable({ defaultOrderBy: 'name', defaultOrder: 'asc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedId, setSelectedId] = useState(null);

  // Bumped after every change so the register is composed again
  const [revision, setRevision] = useState(0);

  const settings = useMemo(() => getSettings(), [revision]);

  const selected = useMemo(() => settings.find((item) => item.id === selectedId) ?? null, [settings, selectedId]);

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

  const filteredData = useMemo(() => settings.filter((item) => matchesFilters(item, filters.state)), [settings, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const typeCounts = useMemo(() => {
    const counts = {};
    settings.forEach((item) => {
      counts[item.type] = (counts[item.type] || 0) + 1;
    });
    return counts;
  }, [settings]);

  const getTypeCount = useCallback((value) => (value === 'all' ? settings.length : typeCounts[value] || 0), [settings, typeCounts]);

  const typeFilterField = useMemo(() => FEATURE_FLAG_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => FEATURE_FLAG_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'state' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    if (filters.state.type !== 'all') {
      list.push({ ...typeFilterField, value: filters.state.type, isActive: true });
    }

    return list;
  }, [filters.state, toolbarFilterFields, typeFilterField]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedId(row.id);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleAction = useCallback((row) => {
    const message = runSettingAction(row);
    if (message) toast.success(message);
    setRevision((value) => value + 1);
  }, []);

  const handleRollout = useCallback((row, rollout) => {
    setRollout(row.id, rollout, 'Super Admin');
    toast.success(`${row.name} rolled out to ${rollout}% of users`);
    setRevision((value) => value + 1);
  }, []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Feature Flags" links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Feature Flags' }]} sx={{ mb: { xs: 3, md: 5 } }} />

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
                      <FeatureFlagsTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onActionRow={() => handleAction(row)}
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

      <FeatureFlagDetailModal setting={selected} open={detailModal.value} onClose={detailModal.onFalse} onAction={handleAction} onRollout={handleRollout} />
    </>
  );
}
