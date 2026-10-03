import { useMemo } from 'react';
import { useDispatch } from 'react-redux';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';
import { ProductGrid } from 'src/components/shop/ecommerce';
import { EmptyState, GoldDivider, ShopBreadcrumbs } from 'src/components/shop/common';

import { useWishlist } from 'src/features/cart/use-wishlist';
import { useCartActions } from 'src/features/cart/use-cart';
import { clearWishlist } from 'src/store/slices/wishlist-slice';
import { useGetProductsQuery } from 'src/store/Reducer/shop-api';

// ----------------------------------------------------------------------

export function WishlistView() {
  const dispatch = useDispatch();
  const { ids } = useWishlist();
  const { add } = useCartActions();
  const { data: products = [], isLoading, isError, refetch } = useGetProductsQuery();

  const items = useMemo(() => {
    const map = new Map(products.map((p) => [String(p.id), p]));
    return ids.map((id) => map.get(id)).filter(Boolean);
  }, [ids, products]);

  const inStock = items.filter((p) => p.stock > 0);

  const addAll = () => inStock.forEach((product, index) => add(product, { silent: index < inStock.length - 1 }));

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      <ShopBreadcrumbs links={[{ name: 'Home', href: paths.shop.root }, { name: 'Wishlist' }]} />

      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'flex-end' }} spacing={2} sx={{ mt: 2, mb: 4 }}>
        <div>
          <Typography variant="h2" component="h1">
            My Wishlist
          </Typography>
          <GoldDivider align="left" sx={{ my: 1.5 }} />
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            {items.length ? `${items.length} saved ${items.length === 1 ? 'item' : 'items'} — saved on this device` : 'Save your favourite fabrics to find them later.'}
          </Typography>
        </div>

        {!!items.length && (
          <Stack direction="row" spacing={1.5}>
            <Button color="inherit" onClick={() => dispatch(clearWishlist())} startIcon={<Iconify icon="solar:trash-bin-minimalistic-linear" />}>
              Clear
            </Button>
            <Button variant="contained" color="primary" disabled={!inStock.length} onClick={addAll} startIcon={<Iconify icon="solar:bag-4-bold" />}>
              Add all to cart
            </Button>
          </Stack>
        )}
      </Stack>

      {!isLoading && !isError && !items.length ? (
        <EmptyState
          icon="solar:heart-linear"
          title="Your wishlist is empty"
          description="Tap the heart on any product to save it here."
          actionLabel="Discover Fabrics"
          actionHref={paths.shop.products}
        />
      ) : (
        <ProductGrid products={items} loading={isLoading} error={isError} onRetry={refetch} skeletonCount={4} columns={{ xs: 2, sm: 3, md: 4 }} />
      )}
    </Container>
  );
}
