import Box from '@mui/material/Box';

import { ProductCard } from './product-card';
import { EmptyState, ErrorState, ProductGridSkeleton } from '../common';

const DEFAULT_COLUMNS = { xs: 2, sm: 3, md: 3, lg: 4 };

export const gridColumnsSx = (columns) => ({
  display: 'grid',
  columnGap: { xs: 1.5, sm: 2, md: 3 },
  rowGap: { xs: 3, md: 5 },
  gridTemplateColumns: Object.fromEntries(Object.entries(columns).map(([bp, n]) => [bp, `repeat(${n}, minmax(0, 1fr))`])),
});

// Below `until`, items become a swipeable row that bleeds to the screen edges with the next item peeking in
export const railSx =
  (itemWidth = { xs: '44%', sm: '30%' }, until = 'md') =>
  (theme) => ({
    [theme.breakpoints.down(until)]: {
      display: 'flex',
      columnGap: theme.spacing(1.5),
      overflowX: 'auto',
      scrollSnapType: 'x proximity',
      scrollbarWidth: 'none',
      '&::-webkit-scrollbar': { display: 'none' },
      marginLeft: theme.spacing(-2),
      marginRight: theme.spacing(-2),
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
      scrollPaddingLeft: theme.spacing(2),
      '& > *': { flex: `0 0 ${itemWidth.xs}`, minWidth: 0, scrollSnapAlign: 'start' },
      [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(-3),
        marginRight: theme.spacing(-3),
        paddingLeft: theme.spacing(3),
        paddingRight: theme.spacing(3),
        scrollPaddingLeft: theme.spacing(3),
        '& > *': { flex: `0 0 ${itemWidth.sm}` },
      },
    },
  });

export function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  columns = DEFAULT_COLUMNS,
  rail = false,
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

  const overrides = Array.isArray(sx) ? sx : [sx];

  return (
    <Box component="ul" aria-label="Products" sx={[{ m: 0, p: 0, listStyle: 'none', ...gridColumnsSx(columns) }, rail && railSx(), ...overrides]}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </Box>
  );
}
