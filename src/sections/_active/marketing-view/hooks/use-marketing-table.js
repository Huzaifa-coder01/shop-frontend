import { useCallback, useEffect, useMemo, useState } from 'react';

import { useSetState } from 'src/hooks/use-set-state';

import { useTable } from 'src/components/table';

import { buildDefaultFilters, DEFAULT_DENSE } from '../marketing-config';

// ----------------------------------------------------------------------
// Every Marketing tab is the same client-side list: filter the in-memory
// rows, paginate them, and feed the status tabs a per-option count. Rather
// than repeat that six times, each tab supplies its own rows, filter
// fields and `matcher` predicate and gets the wired state back. Swapping a
// tab to a real endpoint later means replacing `rows` and the predicate,
// not the table plumbing.
// ----------------------------------------------------------------------

export function useMarketingTable({ rows, filterFields, matcher, statusKey = 'status', defaultOrderBy = 'id', loadingDelay = 400 }) {
  const defaultFilters = useMemo(() => buildDefaultFilters(filterFields), [filterFields]);

  const table = useTable({ defaultOrderBy, defaultOrder: 'desc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(defaultFilters);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), loadingDelay);
    return () => clearTimeout(timer);
  }, [loadingDelay]);

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleRemoveFilter = useCallback(
    (key) => {
      filters.setField(key, defaultFilters[key]);
      table.onResetPage();
    },
    [defaultFilters, filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const filteredData = useMemo(() => rows.filter((row) => matcher(row, filters.state)), [filters.state, matcher, rows]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    rows.forEach((row) => {
      counts[row[statusKey]] = (counts[row[statusKey]] || 0) + 1;
    });
    return counts;
  }, [rows, statusKey]);

  const getStatusCount = useCallback((value) => (value === 'all' ? rows.length : statusCounts[value] || 0), [rows, statusCounts]);

  const statusFilterField = useMemo(() => filterFields.find((field) => field.type === 'status'), [filterFields]);
  const toolbarFilterFields = useMemo(() => filterFields.filter((field) => field.type !== 'status'), [filterFields]);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.type === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.type === 'select' && value && value !== 'all') list.push({ ...field, value, isActive: true });
      if (field.type === 'dateRange' && (value?.startDate || value?.endDate)) list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  return {
    table,
    filters,
    isLoading,
    totalRecords,
    paginatedData,
    filteredData,
    activeFilters,
    statusFilterField,
    toolbarFilterFields,
    getStatusCount,
    handleFilterChange,
    handleRemoveFilter,
    handleResetFilters,
  };
}
