import { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useGetProductsQuery } from 'src/store/Reducer/shop-api';

import { EMPTY_FILTERS, FILTER_PARAMS, sortProducts, filterProducts, countActiveFilters } from './filter-utils';

// ----------------------------------------------------------------------
// Store listing state lives in the URL (?fabric=Lawn,Cotton&sort=newest&page=2)
// so filtered views are shareable and survive back/forward navigation.
// ----------------------------------------------------------------------

const PAGE_SIZE = 12;

const readList = (params, key) => (params.get(key) ? params.get(key).split(',').filter(Boolean) : []);

export function useProductListing({ preset = {}, defaultSort = 'featured', withSearch = false } = {}) {
  const [params, setParams] = useSearchParams();
  const { data: products = [], isLoading, isFetching, isError, refetch } = useGetProductsQuery();

  const query = withSearch ? params.get('q') ?? '' : '';
  const sort = params.get('sort') ?? defaultSort;
  const page = Math.max(1, Number(params.get('page')) || 1);

  // Filters selected by the user (URL) — preset filters are applied on top and locked
  const filters = useMemo(() => {
    const fromUrl = Object.fromEntries(Object.entries(FILTER_PARAMS).map(([key, param]) => [key, readList(params, param)]));
    return { ...EMPTY_FILTERS, ...fromUrl };
  }, [params]);

  const effectiveFilters = useMemo(() => {
    const merged = { ...filters };
    Object.entries(preset).forEach(([key, value]) => {
      merged[key] = value;
    });
    return merged;
  }, [filters, preset]);

  const results = useMemo(() => sortProducts(filterProducts(products, effectiveFilters, query), sort), [products, effectiveFilters, query, sort]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = useMemo(() => results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [results, currentPage]);

  const update = useCallback(
    (mutate) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  const setFilter = useCallback(
    (key, values) =>
      update((next) => {
        if (values.length) next.set(FILTER_PARAMS[key], values.join(','));
        else next.delete(FILTER_PARAMS[key]);
        next.delete('page');
      }),
    [update]
  );

  const toggleFilter = useCallback(
    (key, value) => setFilter(key, filters[key].includes(value) ? filters[key].filter((v) => v !== value) : [...filters[key], value]),
    [filters, setFilter]
  );

  const resetFilters = useCallback(
    () =>
      update((next) => {
        Object.values(FILTER_PARAMS).forEach((param) => next.delete(param));
        next.delete('page');
      }),
    [update]
  );

  const setSort = useCallback(
    (value) =>
      update((next) => {
        next.set('sort', value);
        next.delete('page');
      }),
    [update]
  );

  const setPage = useCallback(
    (value) => {
      update((next) => (value > 1 ? next.set('page', String(value)) : next.delete('page')));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [update]
  );

  return {
    products,
    results,
    pageItems,
    total: results.length,
    page: currentPage,
    pageCount,
    sort,
    query,
    filters,
    lockedKeys: Object.keys(preset),
    activeFilterCount: countActiveFilters(Object.fromEntries(Object.entries(filters).filter(([key]) => !(key in preset)))),
    isLoading,
    isFetching,
    isError,
    refetch,
    setFilter,
    toggleFilter,
    resetFilters,
    setSort,
    setPage,
  };
}
