import Box from '@mui/material/Box';

import { ProductCard } from './product-card';
import { EmptyState, ErrorState, ProductGridSkeleton } from '../common';

// ----------------------------------------------------------------------

const DEFAULT_COLUMNS = { xs: 2, sm: 3, md: 3, lg: 4 };

export const gridColumnsSx = (columns) => ({
  display: 'grid',
  gap: { xs: 1.5, sm: 2.5, md: 3 },
  gridTemplateColumns: Object.fromEntries(Object.entries(columns).map(([bp, n]) => [bp, `repeat(${n}, minmax(0, 1fr))`])),
});

export function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  columns = DEFAULT_COLUMNS,
  skeletonCount = 8,
  emptyTitle = 'No products found',
  emptyDescription,
  emptyAction,
  sx,
}) {
  if (loading) return <ProductGridSkeleton count={skeletonCount} columns={columns} />;

  if (error) return <ErrorState title="Failed to load products" onRetry={onRetry} />;

  if (!products?.length) {
    return (
      <EmptyState
        icon="solar:magnifer-linear"
        title={emptyTitle}
        description={emptyDescription ?? 'Try adjusting your filters or search to find what you are looking for.'}
        {...emptyAction}
      />
    );
  }

  return (
    <Box component="ul" aria-label="Products" sx={{ m: 0, p: 0, listStyle: 'none', ...gridColumnsSx(columns), ...sx }}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </Box>
  );
}
