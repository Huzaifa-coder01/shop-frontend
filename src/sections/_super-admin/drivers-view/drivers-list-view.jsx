import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData, TablePaginationCustom } from 'src/components/table';

import { useDataTable } from 'src/hooks/use-data-table';

import { CAR_OWNER_FILTER_FIELDS, CAR_OWNER_STATUS_OPTIONS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './drivers-config';

import { CAR_OWNERS_DUMMY_DATA, COMPLIANCE_STATUS, DRIVER_KPIS, getFleetSummary, getVehicleComplianceItems } from './mocks/mock-data';

import { DriversTableRow } from './drivers-table-row';
import { useGetSamplesQuery } from 'src/store/Reducer/sample-api';
import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------

export function DriversListView() {
  const [owners] = useState(CAR_OWNERS_DUMMY_DATA);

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
    filterFields: CAR_OWNER_FILTER_FIELDS,
    defaultRowsPerPage: 10,
    defaultDense: DEFAULT_DENSE,
    enableSorting: ENABLE_SORTING,
    debounceMs: 300,
    enablePagination: false,
  });

  // ----------------------------------------------------------------------
  // FILTER DATA
  // ----------------------------------------------------------------------

  const filteredOwners = useMemo(() => {
    let data = [...owners];

    const search = searchDisplayValue?.toLowerCase()?.trim();

    // --------------------------------------------------------------
    // SEARCH
    //
    // Matches the owner, any vehicle (plate / make / model) and
    // any driver on the account.
    // --------------------------------------------------------------

    if (search) {
      data = data.filter((owner) => {
        const vehicleMatch = (owner?.vehicles || []).some(
          (vehicle) =>
            vehicle?.plate?.toLowerCase().includes(search) ||
            vehicle?.make?.toLowerCase().includes(search) ||
            vehicle?.model?.toLowerCase().includes(search) ||
            vehicle?.vin?.toLowerCase().includes(search)
        );

        const driverMatch = (owner?.drivers || []).some((driver) => driver?.name?.toLowerCase().includes(search) || driver?.email?.toLowerCase().includes(search));

        return (
          owner?.name?.toLowerCase().includes(search) ||
          owner?.companyName?.toLowerCase().includes(search) ||
          owner?.email?.toLowerCase().includes(search) ||
          owner?.phone?.toLowerCase().includes(search) ||
          owner?.city?.toLowerCase().includes(search) ||
          owner?.country?.toLowerCase().includes(search) ||
          vehicleMatch ||
          driverMatch
        );
      });
    }

    // --------------------------------------------------------------
    // OWNER STATUS
    // --------------------------------------------------------------

    if (filters.state.status && filters.state.status !== 'all') {
      data = data.filter((owner) => owner.status === filters.state.status);
    }

    // --------------------------------------------------------------
    // OWNER TYPE
    // --------------------------------------------------------------

    if (filters.state.ownerType && filters.state.ownerType !== 'all') {
      data = data.filter((owner) => owner.ownerType === filters.state.ownerType);
    }

    // --------------------------------------------------------------
    // VEHICLE STATUS
    //
    // An owner can hold several vehicles, so the owner is kept
    // when at least one vehicle matches the selected status.
    // --------------------------------------------------------------

    if (filters.state.vehicleStatus && filters.state.vehicleStatus !== 'all') {
      data = data.filter((owner) => (owner?.vehicles || []).some((vehicle) => vehicle?.status === filters.state.vehicleStatus));
    }

    // --------------------------------------------------------------
    // DRIVER STATUS
    // --------------------------------------------------------------

    if (filters.state.driverStatus && filters.state.driverStatus !== 'all') {
      data = data.filter((owner) => (owner?.drivers || []).some((driver) => driver?.status === filters.state.driverStatus));
    }

    // --------------------------------------------------------------
    // COMPLIANCE STATUS
    //
    // Resolved live from each vehicle's expiry dates.
    // --------------------------------------------------------------

    if (filters.state.complianceStatus && filters.state.complianceStatus !== 'all') {
      data = data.filter((owner) => {
        const items = (owner?.vehicles || []).flatMap((vehicle) => getVehicleComplianceItems(vehicle));

        if (filters.state.complianceStatus === COMPLIANCE_STATUS.VALID) {
          return items.length > 0 && items.every((item) => item.status === COMPLIANCE_STATUS.VALID);
        }

        return items.some((item) => item.status === filters.state.complianceStatus);
      });
    }

    // --------------------------------------------------------------
    // ASSIGNMENT RULE
    // --------------------------------------------------------------

    if (filters.state.assignmentMode && filters.state.assignmentMode !== 'all') {
      data = data.filter((owner) => owner?.assignment?.mode === filters.state.assignmentMode);
    }

    // --------------------------------------------------------------
    // CITY
    // --------------------------------------------------------------

    if (filters.state.city && filters.state.city !== 'all') {
      data = data.filter((owner) => owner.city === filters.state.city);
    }

    return data;
  }, [owners, filters.state, searchDisplayValue]);

  // ----------------------------------------------------------------------
  // SORT DATA
  // ----------------------------------------------------------------------

  const sortedOwners = useMemo(() => {
    if (!ENABLE_SORTING || !table.orderBy) {
      return filteredOwners;
    }

    const getSortValue = (owner, column) => {
      const summary = getFleetSummary(owner);

      switch (column) {
        // ----------------------------------------------------------
        // OWNER
        // ----------------------------------------------------------

        case 'owner':
          return owner?.name?.toLowerCase() || '';

        // ----------------------------------------------------------
        // FLEET SIZE
        // ----------------------------------------------------------

        case 'fleetSize':
          return summary.totalVehicles;

        // ----------------------------------------------------------
        // DRIVERS
        // ----------------------------------------------------------

        case 'drivers':
          return summary.totalDrivers;

        // ----------------------------------------------------------
        // APPROVAL QUEUE
        // ----------------------------------------------------------

        case 'approvalQueue':
          return summary.pendingVehicles + summary.pendingDrivers;

        // ----------------------------------------------------------
        // COMPLIANCE
        // ----------------------------------------------------------

        case 'compliance':
          return summary.expiredDocuments * 10 + summary.expiringDocuments;

        // ----------------------------------------------------------
        // PERFORMANCE
        // ----------------------------------------------------------

        case 'performance':
          return owner?.performance?.averageRating || 0;

        // ----------------------------------------------------------
        // ASSIGNMENT
        // ----------------------------------------------------------

        case 'assignmentMode':
          return owner?.assignment?.mode || '';

        // ----------------------------------------------------------
        // EARNINGS
        // ----------------------------------------------------------

        case 'earnings':
          return owner?.earnings?.totalEarned || 0;

        // ----------------------------------------------------------
        // LAST ACTIVE
        // ----------------------------------------------------------

        case 'lastActive':
          return owner?.lastActive ? new Date(owner.lastActive).getTime() : 0;

        // ----------------------------------------------------------

        default:
          return owner?.[column] ?? '';
      }
    };

    return [...filteredOwners].sort((a, b) => {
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
  }, [filteredOwners, table.orderBy, table.order]);

  // ----------------------------------------------------------------------
  // PAGINATION
  // ----------------------------------------------------------------------

  const paginatedOwners = useMemo(() => {
    const start = currentPage * itemsPerPage;

    return sortedOwners.slice(start, start + itemsPerPage);
  }, [sortedOwners, currentPage, itemsPerPage]);

  // ----------------------------------------------------------------------
  // STATUS COUNTS
  // ----------------------------------------------------------------------

  const getStatusCount = useCallback(
    (status) => {
      if (status === 'all') {
        return owners.length;
      }

      return owners.filter((owner) => owner.status === status).length;
    },
    [owners]
  );

  // ----------------------------------------------------------------------
  // STATUS TAB CONFIG
  // ----------------------------------------------------------------------

  const statusFilterField = useMemo(
    () => ({
      key: 'status',
      type: 'status',
      label: 'Owner / Driver Status',
      options: CAR_OWNER_STATUS_OPTIONS,
    }),
    []
  );

  // ----------------------------------------------------------------------
  // TOOLBAR FILTERS
  // ----------------------------------------------------------------------

  const toolbarFilterFields = useMemo(() => CAR_OWNER_FILTER_FIELDS, []);

  // ----------------------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------------------

  return (
    <Box
      sx={{
        px: {
          xs: 2,
          md: 6,
        },
        pb: 5,
        pt: 3,
      }}
    >
      {/* ============================================================ */}
      {/* BREADCRUMBS */}
      {/* ============================================================ */}

      <CustomBreadcrumbs
        heading="Owners & Drivers"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Owners & Drivers',
          },
        ]}
        sx={{
          mb: {
            xs: 3,
            md: 5,
          },
        }}
      />

      {/* ============================================================ */}
      {/* FLEET OVERVIEW */}
      {/* ============================================================ */}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {DRIVER_KPIS.map((item) => (
          <Grid item key={item.title} xs={12} sm={6} md={3}>
            <AppKpiCard item={item} />
          </Grid>
        ))}
      </Grid>

      {/* ============================================================ */}
      {/* TABLE */}
      {/* ============================================================ */}

      <Card>
        {/* ---------------------------------------------------------- */}
        {/* STATUS TABS */}
        {/* ---------------------------------------------------------- */}

        <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

        {/* ---------------------------------------------------------- */}
        {/* TOOLBAR */}
        {/* ---------------------------------------------------------- */}

        <FlexibleTableToolbar
          filterFields={toolbarFilterFields}
          filterValues={{
            ...filters.state,
            search: searchDisplayValue,
          }}
          onFilterChange={handleFilterChange}
          onSearchChange={handleSearchChange}
        />

        {/* ---------------------------------------------------------- */}
        {/* ACTIVE FILTERS */}
        {/* ---------------------------------------------------------- */}

        {canReset && (
          <FlexibleTableFiltersResult
            activeFilters={activeFilters}
            totalResults={filteredOwners.length}
            onResetFilters={handleResetFilters}
            onRemoveFilter={handleRemoveFilter}
            sx={{
              p: 2.5,
              pt: 0,
            }}
          />
        )}

        {/* ---------------------------------------------------------- */}
        {/* TABLE */}
        {/* ---------------------------------------------------------- */}

        <Box
          sx={{
            position: 'relative',
          }}
        >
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
                minWidth: 1450,
              }}
            >
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                rowCount={paginatedOwners.length}
                onSort={ENABLE_SORTING ? table.onSort : undefined}
              />

              <TableBody>
                {paginatedOwners.map((row, index) => (
                  <DriversTableRow key={row._id} row={row} serialNumber={currentPage * itemsPerPage + index + 1} />
                ))}

                <TableNoData notFound={paginatedOwners.length === 0} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Box>

        {/* ---------------------------------------------------------- */}
        {/* PAGINATION */}
        {/* ---------------------------------------------------------- */}

        <TablePaginationCustom
          page={currentPage}
          dense={table.dense}
          count={sortedOwners.length}
          rowsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      </Card>
    </Box>
  );
}
