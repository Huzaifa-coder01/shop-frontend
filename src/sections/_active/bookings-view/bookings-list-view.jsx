import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import dayjs from 'dayjs';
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

import { BookingsDetailModal } from './components/bookings-detail-modal';
import { MOCK_BOOKINGS } from './mocks/mockBookings';
import {
  DEFAULT_DENSE,
  DEFAULT_FILTERS,
  ENABLE_SORTING,
  SHOW_DENSE_TOGGLE,
  TABLE_HEAD,
  BOOKINGS_FILTER_FIELDS,
  getBookingStatusValue,
  getBookingTypeValue,
} from './bookings-config';
import { BookingsTableRow } from './bookings-table-row';

// ----------------------------------------------------------------------

function matchesFilters(card, filterState) {
  const mappedType = getBookingTypeValue(card);

  if (filterState.cardType !== 'all' && mappedType !== filterState.cardType) return false;

  const mappedStatus = getBookingStatusValue(card);

  if (filterState.status?.length && !filterState.status.includes(mappedStatus)) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack =
      `${card.id} ${card.customerName || ''} ${card.groupName || ''} ${card.propertyName || ''} ${card.carName || ''} ${card.comboLabel || ''} ${card.linkedTransactionTitle || ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(card.issuedAt).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(card.issuedAt).isAfter(dayjs(endDate).endOf('day'))) return false;

  const { min, max } = filterState.amountRange || {};
  if (min !== '' && min != null && card.balance < min) return false;
  if (max !== '' && max != null && card.balance > max) return false;

  return true;
}

// ----------------------------------------------------------------------
// Client-side filter/paginate over MOCK_BOOKINGS. Filter state shape
// and handler names deliberately mirror the Transactions module (which
// mirrors `useDataTable`) so swapping this view over to a real
// `virtual-cards-api` + useDataTable later is a rewire, not a rewrite.
// ----------------------------------------------------------------------

export function BookingsListView() {
  const table = useTable({ defaultOrderBy: 'issuedAt', defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const [selectedCard, setSelectedCard] = useState(null);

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

  const filteredData = useMemo(() => MOCK_BOOKINGS.filter((card) => matchesFilters(card, filters.state)), [filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const typeCounts = useMemo(() => {
    const counts = {};
    MOCK_BOOKINGS.forEach((card) => {
      const mappedType = getBookingTypeValue(card);
      counts[mappedType] = (counts[mappedType] || 0) + 1;
    });
    return counts;
  }, []);

  const getTypeCount = useCallback((value) => (value === 'all' ? MOCK_BOOKINGS.length : typeCounts[value] || 0), [typeCounts]);

  const typeFilterField = useMemo(() => BOOKINGS_FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => BOOKINGS_FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'status' && value?.length) list.push({ ...field, value, isActive: true });
      if (field.key === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
      if (field.key === 'amountRange' && (value?.min !== '' || value?.max !== '')) list.push({ ...field, value, isActive: true });
    });

    if (filters.state.cardType !== 'all') {
      list.push({ ...typeFilterField, value: filters.state.cardType, isActive: true });
    }

    return list;
  }, [filters.state, toolbarFilterFields, typeFilterField]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedCard(row);
      detailModal.onTrue();
    },
    [detailModal]
  );

  const handleFreezeRow = useCallback((row) => {
    toast.success(`${row.id} frozen`);
  }, []);

  const handleForceExpireRow = useCallback((row) => {
    toast.success(`${row.id} force expired`);
  }, []);

  const handleCloseRow = useCallback((row) => {
    toast.success(`${row.id} closed`);
  }, []);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="All Bookings" links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Bookings' }]} sx={{ mb: { xs: 3, md: 5 } }} />

        <Card>
          <StatusTabsFilterWrapper filterField={typeFilterField} value={filters.state.cardType} onChange={handleFilterChange} getCount={getTypeCount} />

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
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1600 }}>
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
                      <BookingsTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onFreezeRow={() => handleFreezeRow(row)}
                        onForceExpireRow={() => handleForceExpireRow(row)}
                        onCloseRow={() => handleCloseRow(row)}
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

      <BookingsDetailModal card={selectedCard} open={detailModal.value} onClose={detailModal.onFalse} />
    </>
  );
}
