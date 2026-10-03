import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { useCallback, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { Scrollbar } from 'src/components/scrollbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom } from 'src/components/table';

import { useDeleteSampleMutation, useGetSamplesQuery } from 'src/store/Reducer/sample-api';
import { applySorting } from 'src/utils/table-utils';

import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { useBoolean } from 'src/hooks/use-boolean';
import { useDataTable } from 'src/hooks/use-data-table';
import { useDeleteConfirmation } from 'src/hooks/use-delete-confirmation';

import { GroupQuickForm } from './components/group-quick-form';
import { GROUPS_DUMMY_DATA } from './mocks/mock-data';
import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SAMPLE_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './groups-config';
import { GroupsTableRow } from './groups-table-row';

// ----------------------------------------------------------------------

export function GroupsListView() {
  const quickForm = useBoolean();
  const [editingGroup, setEditingGroup] = useState(null);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingGroup(row);
      quickForm.onTrue();
    },
    [quickForm]
  );

  const {
    table,
    filters,
    currentPage,
    itemsPerPage,
    searchDisplayValue,
    meta,
    isLoading,
    isFetching,
    canReset,
    activeFilters,
    handleSearchChange,
    handleFilterChange,
    handlePageChange,
    handleRowsPerPageChange,
    handleRemoveFilter,
    handleResetFilters,
    enableSorting,
  } = useDataTable({
    queryHook: useGetSamplesQuery,
    defaultFilters: DEFAULT_FILTERS,
    filterFields: SAMPLE_FILTER_FIELDS,
    defaultRowsPerPage: 10,
    defaultDense: DEFAULT_DENSE,
    enableSorting: ENABLE_SORTING,
    debounceMs: 500,
  });

  const { confirm, itemToDelete, isDeleting, handleDeleteRow, handleConfirmDelete, handleCancelDelete } = useDeleteConfirmation(useDeleteSampleMutation, {
    successMessage: 'Group deleted successfully!',
    errorMessage: 'Failed to delete group',
  });

  // TODO: Swap GROUPS_DUMMY_DATA for `dataList` once the real groups API is wired up.
  // Apply client-side sorting with memoization (skipped entirely when sorting is disabled)
  const sortedData = useMemo(() => (enableSorting ? applySorting(GROUPS_DUMMY_DATA, table.orderBy, table.order) : GROUPS_DUMMY_DATA), [table.orderBy, table.order, enableSorting]);

  const totalRecords = GROUPS_DUMMY_DATA.length;

  // Calculate status counts for tabs
  const getStatusCount = useCallback(
    (status) => {
      const statusCounts = meta?.counts || {};
      if (status === 'all') {
        return Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
      }
      return statusCounts[status] || 0;
    },
    [meta]
  );

  // Get status filter field for tabs
  const statusFilterField = useMemo(() => SAMPLE_FILTER_FIELDS.find((f) => f.type === 'status'), []);

  // Get toolbar filter fields (exclude status as it's in tabs)
  const toolbarFilterFields = useMemo(() => SAMPLE_FILTER_FIELDS.filter((f) => f.type !== 'status'), []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Cars Management" links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Cars Management' }]} sx={{ mb: { xs: 3, md: 5 } }} />

        <Card>
          {/* Status Tabs Filter - Conditionally Rendered */}
          <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

          {/* Flexible Toolbar with Debounced Search */}
          <FlexibleTableToolbar
            filterFields={toolbarFilterFields}
            filterValues={{
              ...filters.state,
              search: searchDisplayValue,
            }}
            onFilterChange={handleFilterChange}
            onSearchChange={handleSearchChange}
          />

          {/* Active Filters Display */}
          {canReset && (
            <FlexibleTableFiltersResult
              activeFilters={activeFilters}
              totalResults={totalRecords}
              onResetFilters={handleResetFilters}
              onRemoveFilter={handleRemoveFilter}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Box sx={{ position: 'relative' }}>
            {/* Loading Indicator */}
            {isFetching && (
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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={sortedData.length}
                  onSort={enableSorting ? table.onSort : undefined}
                />

                <TableBody>
                  {!isLoading &&
                    !isFetching &&
                    sortedData.map((row, index) => (
                      <GroupsTableRow
                        key={row._id}
                        row={row}
                        serialNumber={currentPage * itemsPerPage + index + 1}
                        isEditing={quickForm.value && editingGroup?._id === row._id}
                        onEditRow={() => handleOpenEdit(row)}
                        onDeleteRow={() => handleDeleteRow(row._id, row.name)}
                      />
                    ))}

                  {(isLoading || isFetching) && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={itemsPerPage} />}

                  <TableNoData notFound={!isLoading && !isFetching && sortedData.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={currentPage}
            dense={table.dense}
            count={totalRecords}
            rowsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </Card>
      </Box>

      <GroupQuickForm currentGroup={editingGroup} open={quickForm.value} onClose={quickForm.onFalse} />

      <ConfirmDialog
        open={confirm.value}
        onClose={handleCancelDelete}
        title="Delete Group"
        content={
          <>
            Are you sure you want to delete group <strong>{itemToDelete?.name}</strong>? This action cannot be undone.
          </>
        }
        action={
          <Button variant="contained" color="error" onClick={confirm.onFalse} disabled={isDeleting} startIcon={isDeleting && <LinearProgress color="inherit" sx={{ width: 20, height: 3, borderRadius: 1 }} />}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        }
      />
    </>
  );
}
