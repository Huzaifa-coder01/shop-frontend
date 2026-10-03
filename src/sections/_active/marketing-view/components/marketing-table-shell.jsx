import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';

import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Scrollbar } from 'src/components/scrollbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom } from 'src/components/table';

import { ENABLE_SORTING, SHOW_DENSE_TOGGLE } from '../marketing-config';

// ----------------------------------------------------------------------
// The status tabs / toolbar / table / pagination frame every Marketing tab
// renders. It takes the state object returned by useMarketingTable and a
// renderRow callback, so a tab only has to describe its own row markup.
// ----------------------------------------------------------------------

export function MarketingTableShell({ tableState, headLabel, renderRow, minWidth = 1200, emptyRowHeight = 76 }) {
  const {
    table,
    filters,
    isLoading,
    totalRecords,
    paginatedData,
    activeFilters,
    statusFilterField,
    toolbarFilterFields,
    getStatusCount,
    handleFilterChange,
    handleRemoveFilter,
    handleResetFilters,
  } = tableState;

  return (
    <Card>
      <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state[statusFilterField?.key]} onChange={handleFilterChange} getCount={getStatusCount} />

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
        {isLoading && <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 9 }} />}

        <Scrollbar>
          <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth }}>
            <TableHeadCustom order={table.order} orderBy={table.orderBy} headLabel={headLabel} rowCount={paginatedData.length} onSort={ENABLE_SORTING ? table.onSort : undefined} />

            <TableBody>
              {!isLoading && paginatedData.map((row, index) => renderRow(row, table.page * table.rowsPerPage + index + 1))}

              {isLoading && <TableEmptyRows height={table.dense ? 56 : emptyRowHeight} emptyRows={table.rowsPerPage} />}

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
  );
}

MarketingTableShell.propTypes = {
  tableState: PropTypes.object.isRequired,
  headLabel: PropTypes.array.isRequired,
  renderRow: PropTypes.func.isRequired,
  minWidth: PropTypes.number,
  emptyRowHeight: PropTypes.number,
};
