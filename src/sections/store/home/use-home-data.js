import { useMemo } from 'react';

import { useGetBannersQuery, useGetProductsQuery, useGetCategoriesQuery, useGetCollectionsQuery } from 'src/store/Reducer/shop-api';

// ----------------------------------------------------------------------
// Everything the home page sections need, loaded in parallel.

export function useHomeData() {
  const products = useGetProductsQuery();
  const categories = useGetCategoriesQuery();
  const collections = useGetCollectionsQuery();
  const banners = useGetBannersQuery();
  const queries = [products, categories, collections, banners];

  const data = useMemo(
    () => ({
      products: products.data ?? [],
      categories: categories.data ?? [],
      collections: collections.data ?? [],
      banners: banners.data ?? [],
    }),
    [products.data, categories.data, collections.data, banners.data]
  );

  return {
    data,
    isLoading: queries.some((q) => q.isLoading),
    isError: queries.some((q) => q.isError),
    refetch: () => queries.forEach((q) => q.refetch()),
  };
}
