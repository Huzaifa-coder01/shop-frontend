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

import { IntegrationDetailModal } from './components/integration-detail-modal';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, INTEGRATION_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './integrations-config';
import { IntegrationsTableRow } from './integrations-table-row';
import { getIntegrations, revokeIntegration, runIntegrationAction } from './mocks/integrations-register';

// ----------------------------------------------------------------------

function matchesFilters(item, filterState) {
  if (filterState.type !== 'all' && item.type !== filterState.type) return false;

  if (filterState.health !== 'all' && item.severity !== filterState.health) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${item.id} ${item.name} ${item.subtitle} ${item.provider} ${item.owner}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Integrations is one register over records several modules own, so the
// list re-reads `getIntegrations()` after every action rather than
// holding its own copy — that way a rotation here and the same rotation
// in System Health or Commission Master can never disagree.
// ----------------------------------------------------------------------

export function IntegrationsListView() {
  const table = useTable({ defaultOrderBy: 'name', defaultOrder: 'asc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedId, setSelectedId] = useState(null);

  // Bumped after every action so the register is composed again
  const [revision, setRevision] = useState(0);

  const integrations = useMemo(() => getIntegrations(), [revision]);

  const selected = useMemo(() => integrations.find((item) => item.id === selectedId) ?? null, [integrations, selectedId]);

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

  const filteredData = useMemo(() => integrations.filter((item) => matchesFilters(item, filters.state)), [integrations, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const typeCounts = useMemo(() => {
    const counts = {};
    integrations.forEach((item) => {
      counts[item.type] = (counts[item.type] || 0) + 1;
    });
    return counts;
  }, [integrations]);

  const getTypeCount = useCallback((value) => (value === 'all' ? integrations.length : typeCounts[value] || 0), [integrations, typeCounts]);

  const typeFilterField = useMemo(() => INTEGRATION_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => INTEGRATION_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'health' && value !== 'all') list.push({ ...field, value, isActive: true });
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
    const message = runIntegrationAction(row);
    if (message) toast.success(message);
    setRevision((value) => value + 1);
  }, []);

  const handleRevoke = useCallback(
    (row) => {
      const message = revokeIntegration(row);
      if (message) toast.success(message);
      setRevision((value) => value + 1);
      detailModal.onFalse();
    },
    [detailModal]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Integrations" links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Integrations' }]} sx={{ mb: { xs: 3, md: 5 } }} />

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
                      <IntegrationsTableRow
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

      <IntegrationDetailModal integration={selected} open={detailModal.value} onClose={detailModal.onFalse} onAction={handleAction} onRevoke={handleRevoke} />
    </>
  );
}
