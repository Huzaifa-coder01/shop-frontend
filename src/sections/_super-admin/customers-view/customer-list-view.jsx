import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';

import { useCallback, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData, TablePaginationCustom } from 'src/components/table';

import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';

import { useDataTable } from 'src/hooks/use-data-table';

import { CUSTOMER_FILTER_FIELDS, CUSTOMER_STATUS_OPTIONS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './customer-config';

import { CUSTOMER_KPIS, CUSTOMER_STATUS, USERS_DUMMY_DATA } from './mocks/mock-data';

import { CustomersTableRow } from './customer-table-row';
import { useGetSamplesQuery } from 'src/store/Reducer/sample-api';
import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------

export function CustomersListView() {
  const [customers] = useState(USERS_DUMMY_DATA);

  const {
    table,
    filters,
    currentPage,
    itemsPerPage,
    searchDisplayValue,
    canReset,
    activeFilters,
    handleSearchChange,
    handleFilterChange,
    handlePageChange,
    handleRowsPerPageChange,
    handleRemoveFilter,
    handleResetFilters,
  } = useDataTable({
    queryHook: useGetSamplesQuery,
    defaultFilters: DEFAULT_FILTERS,
    filterFields: CUSTOMER_FILTER_FIELDS,
    defaultRowsPerPage: 10,
    defaultDense: DEFAULT_DENSE,
    enableSorting: ENABLE_SORTING,
    debounceMs: 300,
    enablePagination: false,
  });

  // ----------------------------------------------------------------------
  // FILTER DATA
  // ----------------------------------------------------------------------

  const filteredCustomers = useMemo(() => {
    let data = [...customers];

    const search = searchDisplayValue?.toLowerCase()?.trim();

    // Search
    if (search) {
      data = data.filter((customer) => {
        return (
          customer?.name?.toLowerCase().includes(search) ||
          customer?.email?.toLowerCase().includes(search) ||
          customer?.phone?.toLowerCase().includes(search) ||
          customer?.city?.toLowerCase().includes(search) ||
          customer?.country?.toLowerCase().includes(search)
        );
      });
    }

    // Status
    if (filters.state.status && filters.state.status !== 'all') {
      data = data.filter((customer) => customer.status === filters.state.status);
    }

    // KYC Status
    if (filters.state.kycStatus && filters.state.kycStatus !== 'all') {
      data = data.filter((customer) => customer.kycStatus === filters.state.kycStatus);
    }

    // Risk Level
    if (filters.state.riskLevel && filters.state.riskLevel !== 'all') {
      data = data.filter((customer) => customer.riskLevel === filters.state.riskLevel);
    }

    // City
    if (filters.state.city && filters.state.city !== 'all') {
      data = data.filter((customer) => customer.city === filters.state.city);
    }

    return data;
  }, [customers, filters.state, searchDisplayValue]);

  // ----------------------------------------------------------------------
  // SORT DATA
  // ----------------------------------------------------------------------

  const sortedCustomers = useMemo(() => {
    if (!ENABLE_SORTING || !table.orderBy) {
      return filteredCustomers;
    }

    const getSortValue = (customer, column) => {
      switch (column) {
        case 'customer':
          return customer?.name?.toLowerCase() || '';

        case 'phone':
          return customer?.phone || '';

        case 'status':
          return customer?.status || '';

        case 'kycStatus':
          return customer?.kycStatus || '';

        case 'riskLevel': {
          const riskOrder = {
            low: 1,
            medium: 2,
            high: 3,
          };

          return riskOrder[customer?.riskLevel] || 0;
        }

        case 'bookings':
          return customer?.totalBookings ?? customer?.bookings?.length ?? 0;

        case 'spent':
          return customer?.totalSpent ?? 0;

        case 'joinedAt':
          return customer?.joinedAt ? new Date(customer.joinedAt).getTime() : 0;

        case 'lastActive':
          return customer?.lastActive ? new Date(customer.lastActive).getTime() : 0;

        default:
          return customer?.[column] ?? '';
      }
    };

    return [...filteredCustomers].sort((a, b) => {
      const aValue = getSortValue(a, table.orderBy);
      const bValue = getSortValue(b, table.orderBy);

      if (aValue < bValue) {
        return table.order === 'asc' ? -1 : 1;
      }

      if (aValue > bValue) {
        return table.order === 'asc' ? 1 : -1;
      }

      return 0;
    });
  }, [filteredCustomers, table.orderBy, table.order]);

  // ----------------------------------------------------------------------
  // PAGINATION
  // ----------------------------------------------------------------------

  const paginatedCustomers = useMemo(() => {
    const start = currentPage * itemsPerPage;

    return sortedCustomers.slice(start, start + itemsPerPage);
  }, [sortedCustomers, currentPage, itemsPerPage]);

  // ----------------------------------------------------------------------
  // STATUS COUNTS
  // ----------------------------------------------------------------------

  const getStatusCount = useCallback(
    (status) => {
      if (status === 'all') {
        return customers.length;
      }

      return customers.filter((customer) => customer.status === status).length;
    },
    [customers]
  );

  // ----------------------------------------------------------------------
  // STATUS TAB CONFIG
  // ----------------------------------------------------------------------

  const statusFilterField = useMemo(
    () => ({
      key: 'status',
      type: 'status',
      label: 'Status',
      options: CUSTOMER_STATUS_OPTIONS,
    }),
    []
  );

  // ----------------------------------------------------------------------
  // TOOLBAR FILTERS
  // ----------------------------------------------------------------------

  const toolbarFilterFields = useMemo(() => CUSTOMER_FILTER_FIELDS, []);

  // ----------------------------------------------------------------------

  return (
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        pb: 5,
        pt: 3,
      }}
    >
      {/* Breadcrumbs */}

      <CustomBreadcrumbs
        heading="Backups"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Backups',
          },
        ]}
        sx={{
          mb: {
            xs: 3,
            md: 5,
          },
        }}
      />

      {/* ---------------------------------------------------------------- */}
      {/* SUMMARY CARDS */}
      {/* ---------------------------------------------------------------- */}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {CUSTOMER_KPIS.map((item) => (
          <Grid item key={item.title} xs={12} sm={6} md={3}>
            <AppKpiCard item={item} />
          </Grid>
        ))}
      </Grid>

      {/* ---------------------------------------------------------------- */}
      {/* TABLE */}
      {/* ---------------------------------------------------------------- */}

      <Card>
        {/* Status Tabs */}

        <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

        {/* Toolbar */}

        <FlexibleTableToolbar
          filterFields={toolbarFilterFields}
          filterValues={{
            ...filters.state,
            search: searchDisplayValue,
          }}
          onFilterChange={handleFilterChange}
          onSearchChange={handleSearchChange}
        />

        {/* Active Filters */}

        {canReset && (
          <FlexibleTableFiltersResult
            activeFilters={activeFilters}
            totalResults={filteredCustomers.length}
            onResetFilters={handleResetFilters}
            onRemoveFilter={handleRemoveFilter}
            sx={{
              p: 2.5,
              pt: 0,
            }}
          />
        )}

        {/* Table */}

        <Box sx={{ position: 'relative' }}>
          <LinearProgress
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 9,
              opacity: 0,
            }}
          />

          <Scrollbar>
            <Table
              size={table.dense ? 'small' : 'medium'}
              sx={{
                minWidth: 1200,
              }}
            >
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                rowCount={paginatedCustomers.length}
                onSort={ENABLE_SORTING ? table.onSort : undefined}
              />

              <TableBody>
                {paginatedCustomers.map((row, index) => (
                  <CustomersTableRow key={row._id} row={row} serialNumber={currentPage * itemsPerPage + index + 1} />
                ))}

                <TableNoData notFound={paginatedCustomers.length === 0} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Box>

        {/* Pagination */}

        <TablePaginationCustom
          page={currentPage}
          dense={table.dense}
          count={sortedCustomers.length}
          rowsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      </Card>
    </Box>
  );
}
