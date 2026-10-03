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

import { DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, OWNER_STATUS_OPTIONS, PROPERTY_OWNER_FILTER_FIELDS, SHOW_DENSE_TOGGLE, TABLE_HEAD } from './property-owners-config';

import { OWNER_STATUS, PAYOUT_STATUS, PROPERTY_OWNERS_DUMMY_DATA, PROPERTY_OWNER_KPIS, PROPERTY_STATUS, VERIFICATION_STATUS } from './mocks/mock-data';

import { PropertyOwnersTableRow } from './property-owners-table-row';
import { useGetSamplesQuery } from 'src/store/Reducer/sample-api';
import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

// ----------------------------------------------------------------------

export function PropertyOwnersListView() {
  const [owners] = useState(PROPERTY_OWNERS_DUMMY_DATA);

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
    filterFields: PROPERTY_OWNER_FILTER_FIELDS,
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
    // --------------------------------------------------------------

    if (search) {
      data = data.filter((owner) => {
        const propertyMatch = (owner?.properties || []).some(
          (property) => property?.title?.toLowerCase().includes(search) || property?.city?.toLowerCase().includes(search) || property?.category?.toLowerCase().includes(search)
        );

        return (
          owner?.name?.toLowerCase().includes(search) ||
          owner?.email?.toLowerCase().includes(search) ||
          owner?.phone?.toLowerCase().includes(search) ||
          owner?.city?.toLowerCase().includes(search) ||
          owner?.country?.toLowerCase().includes(search) ||
          owner?.payout?.bankName?.toLowerCase().includes(search) ||
          propertyMatch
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
    // VERIFICATION STATUS
    // --------------------------------------------------------------

    if (filters.state.verificationStatus && filters.state.verificationStatus !== 'all') {
      data = data.filter((owner) => owner?.verification?.status === filters.state.verificationStatus);
    }

    // --------------------------------------------------------------
    // PAYOUT STATUS
    // --------------------------------------------------------------

    if (filters.state.payoutStatus && filters.state.payoutStatus !== 'all') {
      data = data.filter((owner) => owner?.payout?.status === filters.state.payoutStatus);
    }

    // --------------------------------------------------------------
    // PROPERTY STATUS
    //
    // An owner can have multiple properties.
    // Therefore, the owner is included if at least one
    // property matches the selected status.
    // --------------------------------------------------------------

    if (filters.state.propertyStatus && filters.state.propertyStatus !== 'all') {
      data = data.filter((owner) => (owner?.properties || []).some((property) => property?.status === filters.state.propertyStatus));
    }

    // --------------------------------------------------------------
    // QUALITY SCORE
    // --------------------------------------------------------------

    if (filters.state.qualityScore && filters.state.qualityScore !== 'all') {
      data = data.filter((owner) =>
        (owner?.properties || []).some((property) => {
          const score = property?.quality?.score || 0;

          switch (filters.state.qualityScore) {
            case 'excellent':
              return score >= 90;

            case 'good':
              return score >= 75 && score < 90;

            case 'average':
              return score >= 50 && score < 75;

            case 'poor':
              return score < 50;

            default:
              return true;
          }
        })
      );
    }

    // --------------------------------------------------------------
    // CITY
    // --------------------------------------------------------------

    if (filters.state.city && filters.state.city !== 'all') {
      data = data.filter((owner) => {
        if (owner.city === filters.state.city) {
          return true;
        }

        return (owner?.properties || []).some((property) => property?.city === filters.state.city);
      });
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

    const getAverageQualityScore = (owner) => {
      const properties = owner?.properties || [];

      if (!properties.length) {
        return 0;
      }

      const total = properties.reduce((sum, property) => sum + (property?.quality?.score || 0), 0);

      return total / properties.length;
    };

    const getSortValue = (owner, column) => {
      switch (column) {
        // ----------------------------------------------------------
        // OWNER
        // ----------------------------------------------------------

        case 'owner':
          return owner?.name?.toLowerCase() || '';

        // ----------------------------------------------------------
        // PROPERTIES
        // ----------------------------------------------------------

        case 'properties':
          return owner?.properties?.length || 0;

        // ----------------------------------------------------------
        // PERFORMANCE
        // ----------------------------------------------------------

        case 'performance':
          return owner?.performance?.averageRating || 0;

        // ----------------------------------------------------------
        // VERIFICATION
        // ----------------------------------------------------------

        case 'verificationStatus':
          return owner?.verification?.status || '';

        // ----------------------------------------------------------
        // PAYOUT
        // ----------------------------------------------------------

        case 'payoutStatus':
          return owner?.payout?.status || '';

        // ----------------------------------------------------------
        // QUALITY
        // ----------------------------------------------------------

        case 'qualityScore':
          return getAverageQualityScore(owner);

        // ----------------------------------------------------------
        // EARNINGS
        // ----------------------------------------------------------

        case 'earnings':
          return owner?.payout?.totalEarned || 0;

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
      label: 'Owner Status',
      options: OWNER_STATUS_OPTIONS,
    }),
    []
  );

  // ----------------------------------------------------------------------
  // TOOLBAR FILTERS
  // ----------------------------------------------------------------------

  const toolbarFilterFields = useMemo(() => PROPERTY_OWNER_FILTER_FIELDS, []);

  // ----------------------------------------------------------------------
  // SUMMARY DATA
  // ----------------------------------------------------------------------

  const summaryData = useMemo(() => {
    const properties = owners.flatMap((owner) => owner?.properties || []);

    const totalEarnings = owners.reduce((total, owner) => total + (owner?.payout?.totalEarned || 0), 0);

    const pendingPayout = owners.reduce((total, owner) => total + (owner?.payout?.pendingAmount || 0), 0);

    const payoutIssues = owners.filter(
      (owner) => owner?.payout?.status === PAYOUT_STATUS.PENDING || owner?.payout?.status === PAYOUT_STATUS.RESTRICTED || owner?.payout?.status === PAYOUT_STATUS.UNDER_REVIEW
    ).length;

    const totalQuality = properties.reduce((total, property) => total + (property?.quality?.score || 0), 0);

    const averageQuality = properties.length ? Math.round(totalQuality / properties.length) : 0;

    return {
      totalOwners: owners.length,

      activeOwners: owners.filter((owner) => owner.status === OWNER_STATUS.ACTIVE).length,

      pendingVerification: owners.filter((owner) => owner?.verification?.status === VERIFICATION_STATUS.PENDING).length,

      totalProperties: properties.length,

      pendingProperties: properties.filter((property) => property?.status === PROPERTY_STATUS.PENDING).length,

      approvedProperties: properties.filter((property) => property?.status === PROPERTY_STATUS.APPROVED).length,

      totalEarnings,

      pendingPayout,

      payoutIssues,

      averageQuality,
    };
  }, [owners]);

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
        heading="Property Owners"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Property Owners',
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
      {/* CARDS */}
      {/* ============================================================ */}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {PROPERTY_OWNER_KPIS.map((item) => (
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
                minWidth: 1350,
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
                  <PropertyOwnersTableRow key={row._id} row={row} serialNumber={currentPage * itemsPerPage + index + 1} />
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

// ----------------------------------------------------------------------
// SUMMARY CARD
// ----------------------------------------------------------------------

function SummaryCard({ title, value, subtitle }) {
  return (
    <Card
      sx={{
        p: 2.5,
        height: '100%',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>

      <Typography
        variant="h4"
        sx={{
          mt: 1,
          mb: 0.5,
        }}
      >
        {value}
      </Typography>

      {subtitle && (
        <Typography variant="caption" color="text.disabled">
          {subtitle}
        </Typography>
      )}
    </Card>
  );
}
