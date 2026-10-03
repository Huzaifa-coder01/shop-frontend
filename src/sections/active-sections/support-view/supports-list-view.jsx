import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { memo, useCallback, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { SUPPORT_STATUS_OPTIONS } from 'src/_mock';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { Scrollbar } from 'src/components/scrollbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom } from 'src/components/table';

import { useDeleteWalletMutation, useGetWalletsQuery } from 'src/store/Reducer/wallets-api';
import { applySorting } from 'src/utils/table-utils';

// Import flexible table system
import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { useDataTable } from 'src/hooks/use-data-table';
import { useDeleteConfirmation } from 'src/hooks/use-delete-confirmation';
import { useBoolean } from 'src/hooks/use-boolean';

import { DUMMYDATA } from './mocks/mock-data';
import { SupportTableRow } from './support-table-row';
import { SupportDetailModal } from './components/support-detail-modal';

// ----------------------------------------------------------------------

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'new', label: 'New', color: 'info' },
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'customer', label: 'Waiting on Customer', color: 'default' },
  { value: 'resolved', label: 'Resolved', color: 'success' },
  { value: 'escalated', label: 'Escalated', color: 'error' },
];

const TABLE_HEAD = [
  { id: 'sr', label: 'Sr#', width: 80 },
  { id: 'ticketId', label: 'Ticket ID' },
  { id: 'customer', label: 'Customer' },
  { id: 'priority', label: 'Priority' },
  { id: 'subject', label: 'Subject' },
  { id: 'slaDueAt', label: 'SLA Timer', minWidth: 130 },
  { id: 'assignedTo', label: 'Assigned To' },
  { id: 'status', label: 'Status' },
  { id: 'resolution', label: 'Resolution' },
  { id: 'actions', label: 'Actions', width: 120, align: 'center' },
];

// ----------------------------------------------------------------------

const WALLET_FILTER_FIELDS = [
  createFilterField.status({
    options: STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search ticket ID, customer, or subject...',
  }),
];

// Generate default filter values from field definitions
const DEFAULT_FILTERS = WALLET_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

// Memoized Table Content Component
const TableContent = memo(({ isLoading, isFetching, rows, currentPage, itemsPerPage, onDeleteRow, onViewRow, table }) => (
  <TableBody>
    {!isLoading &&
      !isFetching &&
      rows.map((row, index) => (
        <SupportTableRow
          key={row._id}
          row={row}
          serialNumber={currentPage * itemsPerPage + index + 1}
          onDeleteRow={() => onDeleteRow(row._id, row.name)}
          onViewRow={() => onViewRow(row)}
        />
      ))}

    {(isLoading || isFetching) && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={itemsPerPage} />}

    <TableNoData notFound={!isLoading && !isFetching && rows.length === 0} />
  </TableBody>
));

TableContent.displayName = 'TableContent';

// ----------------------------------------------------------------------

export function SupportListView() {
  const detailModal = useBoolean();
  const [selectedSupport, setSelectedSupport] = useState(null);
  const {
    table,
    filters,
    currentPage,
    itemsPerPage,
    searchDisplayValue,
    dataList,
    totalRecords,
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
  } = useDataTable({
    queryHook: useGetWalletsQuery,
    defaultFilters: DEFAULT_FILTERS,
    filterFields: WALLET_FILTER_FIELDS,
    defaultRowsPerPage: 10,
    defaultDense: true,
    debounceMs: 500,
  });

  const { confirm, itemToDelete, isDeleting, handleDeleteRow, handleConfirmDelete, handleCancelDelete } = useDeleteConfirmation(useDeleteWalletMutation, {
    successMessage: 'Support ticket deleted successfully!',
    errorMessage: 'Failed to delete support ticket',
  });

  const statusCounts = useMemo(
    () =>
      DUMMYDATA.reduce((acc, ticket) => {
        acc[ticket.status] = (acc[ticket.status] || 0) + 1;
        return acc;
      }, {}),
    []
  );

  const filteredData = useMemo(() => {
    const query = (searchDisplayValue || filters.state.search || '').trim().toLowerCase();

    return DUMMYDATA.filter((ticket) => {
      const matchesStatus = filters.state.status === 'all' || ticket.status === filters.state.status;
      const haystack = [ticket.ticketId, ticket.name, ticket.email, ticket.subject, ticket.message].join(' ').toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [filters.state, searchDisplayValue]);

  const paginatedData = useMemo(() => filteredData.slice(currentPage * itemsPerPage, currentPage * itemsPerPage + itemsPerPage), [filteredData, currentPage, itemsPerPage]);

  const sortedData = useMemo(() => applySorting(paginatedData, table.orderBy, table.order), [paginatedData, table.orderBy, table.order]);

  const getStatusCount = useCallback(
    (status) => {
      if (status === 'all') {
        return DUMMYDATA.length;
      }
      return statusCounts[status] || 0;
    },
    [statusCounts]
  );

  const statusFilterField = useMemo(() => WALLET_FILTER_FIELDS.find((f) => f.type === 'status'), []);

  const toolbarFilterFields = useMemo(() => WALLET_FILTER_FIELDS.filter((f) => f.type !== 'status'), []);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedSupport(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="Support Center" links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Support Center' }]} sx={{ mb: { xs: 3, md: 5 } }} />

        <Card>
          <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

          <FlexibleTableToolbar
            filterFields={toolbarFilterFields}
            filterValues={{
              ...filters.state,
              search: searchDisplayValue,
            }}
            onFilterChange={handleFilterChange}
            onSearchChange={handleSearchChange}
          />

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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1180 }}>
                <TableHeadCustom order={table.order} orderBy={table.orderBy} headLabel={TABLE_HEAD} rowCount={filteredData.length} onSort={table.onSort} />

                <TableContent
                  isLoading={isLoading}
                  isFetching={isFetching}
                  rows={sortedData}
                  currentPage={currentPage}
                  itemsPerPage={itemsPerPage}
                  onDeleteRow={handleDeleteRow}
                  onViewRow={handleViewRow}
                  table={table}
                />
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={currentPage}
            dense={table.dense}
            count={filteredData.length}
            rowsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </Card>
      </Box>

      <ConfirmDialog
        open={confirm.value}
        onClose={handleCancelDelete}
        title="Delete Support Ticket"
        content={
          <>
            Are you sure you want to delete ticket <strong>{itemToDelete?.name}</strong>? This action cannot be undone.
          </>
        }
        action={
          <Button variant="contained" color="error" onClick={handleConfirmDelete} disabled={isDeleting} startIcon={isDeleting && <LinearProgress color="inherit" sx={{ width: 20, height: 3, borderRadius: 1 }} />}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        }
      />

      <SupportDetailModal support={selectedSupport} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
