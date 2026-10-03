import { useMemo, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Checkbox from '@mui/material/Checkbox';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';

import { useResponsive } from 'src/hooks/use-responsive';

import { useTable, TableHeadCustom, TableSelectedAction, TablePaginationCustom } from 'src/components/table';

import { adminCardSx } from './card-styles';
import { EmptyState, ErrorState } from '../common';

// ----------------------------------------------------------------------
// Generic admin table built on the template's table helpers.
//
// columns: [{ id, label, align, width, minWidth, wrap = false, sortable = true, sortValue(row), render(row) }]
// renderMobileRow(row): optional card layout used below the `md` breakpoint.
// ----------------------------------------------------------------------

const defaultValue = (row, column) => (column.sortValue ? column.sortValue(row) : row[column.id]);

function compare(a, b) {
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b, undefined, { numeric: true });
  return a < b ? -1 : a > b ? 1 : 0;
}

export function DataTable({
  columns,
  rows = [],
  rowKey = 'id',
  loading,
  error,
  onRetry,
  toolbar,
  selectable = false,
  bulkActions,
  onRowClick,
  renderMobileRow,
  emptyTitle = 'No records found',
  emptyDescription,
  emptyAction,
  defaultOrderBy,
  defaultOrder = 'asc',
  defaultRowsPerPage = 10,
  resetKey,
  ariaLabel = 'Data table',
}) {
  const table = useTable({ defaultOrderBy: defaultOrderBy ?? columns[0]?.id, defaultOrder, defaultRowsPerPage });
  const isMobile = !useResponsive('up', 'md');
  const mobileCards = isMobile && renderMobileRow;
  const { setPage, setSelected } = table;

  // Reset paging and selection whenever filters change
  useEffect(() => {
    setPage(0);
    setSelected([]);
  }, [resetKey, setPage, setSelected]);

  const sorted = useMemo(() => {
    const column = columns.find((c) => c.id === table.orderBy);
    if (!column || column.sortable === false) return rows;
    const direction = table.order === 'desc' ? -1 : 1;
    return [...rows].sort((a, b) => compare(defaultValue(a, column), defaultValue(b, column)) * direction);
  }, [rows, columns, table.orderBy, table.order]);

  // Jump back when the current page no longer exists (e.g. after deleting rows)
  useEffect(() => {
    if (table.page > 0 && table.page * table.rowsPerPage >= rows.length) setPage(0);
  }, [rows.length, table.page, table.rowsPerPage, setPage]);

  const pageRows = sorted.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage);
  const keyOf = (row) => row[rowKey];
  const pageKeys = pageRows.map(keyOf);
  const selectedOnPage = table.selected.filter((k) => pageKeys.includes(k));

  const pagination = (
    <TablePaginationCustom
      page={table.page}
      count={rows.length}
      rowsPerPage={table.rowsPerPage}
      rowsPerPageOptions={[5, 10, 25, 50]}
      onPageChange={table.onChangePage}
      onRowsPerPageChange={table.onChangeRowsPerPage}
      labelRowsPerPage={isMobile ? 'Rows' : 'Rows per page'}
    />
  );

  let body;
  if (error) body = <ErrorState compact title="Failed to load data" description={error.message} onRetry={onRetry} />;
  else if (!loading && !rows.length) body = <EmptyState compact icon="solar:inbox-line-linear" title={emptyTitle} description={emptyDescription} {...emptyAction} />;

  return (
    <Card sx={adminCardSx}>
      {toolbar}

      {body ??
        (mobileCards ? (
          <Stack>
            {selectable && !!table.selected.length && (
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1, bgcolor: 'primary.lighter' }}>
                <Typography variant="subtitle2" sx={{ color: 'primary.main' }}>
                  {table.selected.length} selected
                </Typography>
                <Stack direction="row">{bulkActions?.(table.selected, () => table.setSelected([]))}</Stack>
              </Stack>
            )}
            <Stack divider={<Box sx={{ borderTop: (theme) => `dashed 1px ${theme.vars.palette.divider}` }} />}>
              {loading
                ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} variant="rectangular" height={88} sx={{ m: 2, borderRadius: 1.5 }} />)
                : pageRows.map((row) => (
                    <Box
                      key={keyOf(row)}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      sx={{ px: 2, py: 1.75, cursor: onRowClick ? 'pointer' : 'default', '&:hover': onRowClick && { bgcolor: 'action.hover' } }}
                    >
                      {renderMobileRow(row, { selected: table.selected.includes(keyOf(row)), onSelect: () => table.onSelectRow(keyOf(row)) })}
                    </Box>
                  ))}
            </Stack>
          </Stack>
        ) : (
          <Box sx={{ position: 'relative' }}>
            {selectable && (
              <TableSelectedAction
                numSelected={table.selected.length}
                rowCount={pageRows.length}
                onSelectAllRows={(checked) => table.onSelectAllRows(checked, pageKeys)}
                action={bulkActions?.(table.selected, () => table.setSelected([]))}
              />
            )}
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size="medium" aria-label={ariaLabel} sx={{ minWidth: 720 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={columns}
                  rowCount={pageRows.length}
                  numSelected={selectedOnPage.length}
                  onSort={(id) => columns.find((c) => c.id === id)?.sortable !== false && table.onSort(id)}
                  onSelectAllRows={selectable ? (checked) => table.onSelectAllRows(checked, pageKeys) : undefined}
                />
                <TableBody>
                  {loading
                    ? Array.from({ length: 5 }, (_, i) => (
                        <TableRow key={i}>
                          {selectable && <TableCell padding="checkbox" />}
                          {columns.map((c) => (
                            <TableCell key={c.id}>
                              <Skeleton />
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
                    : pageRows.map((row) => {
                        const key = keyOf(row);
                        const isSelected = table.selected.includes(key);
                        return (
                          <TableRow
                            hover
                            key={key}
                            selected={isSelected}
                            onClick={onRowClick ? () => onRowClick(row) : undefined}
                            sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                          >
                            {selectable && (
                              <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                                <Checkbox checked={isSelected} onChange={() => table.onSelectRow(key)} inputProps={{ 'aria-label': `Select row ${key}` }} />
                              </TableCell>
                            )}
                            {columns.map((c) => (
                              <TableCell key={c.id} align={c.align} sx={{ width: c.width, minWidth: c.minWidth, whiteSpace: c.wrap ? 'normal' : 'nowrap' }}>
                                {c.render ? c.render(row) : row[c.id]}
                              </TableCell>
                            ))}
                          </TableRow>
                        );
                      })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        ))}

      {!body && !loading && rows.length > 5 && pagination}
    </Card>
  );
}
