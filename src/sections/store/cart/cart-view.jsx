import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { CartItem, OrderSummary } from 'src/components/shop/ecommerce';
import { EmptyState, ErrorState, LoadingState, ShopBreadcrumbs } from 'src/components/shop/common';

import { useCart } from 'src/features/cart/use-cart';
import { STICKY_TOP } from 'src/layouts/store/config-layout';

export function CartView() {
  const cart = useCart();
  const hasStockIssue = cart.lines.some((line) => line.quantity > line.product.stock);

  let content;
  if (cart.isLoading) content = <LoadingState label="Loading your cart…" />;
  else if (cart.isError) content = <ErrorState title="Failed to load your cart" />;
  else if (cart.isEmpty)
    content = (
      <EmptyState
        icon="solar:bag-4-linear"
        title="Your cart is empty"
        description="Looks like you haven’t added any fabrics yet. Explore our latest collections."
        actionLabel="Start Shopping"
        actionHref={paths.shop.products}
      />
    );
  else {
    content = (
      <Box
        sx={{ display: 'grid', gap: { xs: 3, md: 4 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 340px', lg: 'minmax(0, 1fr) 380px' }, alignItems: 'start' }}
      >
        <Card sx={{ px: { xs: 2, md: 3 }, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 2 }}>
            <Typography variant="subtitle1" component="h2">
              {cart.totals.itemCount} {cart.totals.itemCount === 1 ? 'item' : 'items'}
            </Typography>
            <Button size="small" color="inherit" onClick={cart.clear} startIcon={<Iconify icon="solar:trash-bin-minimalistic-linear" />}>
              Clear cart
            </Button>
          </Stack>
          <Divider />
          <Stack component="ul" divider={<Divider />} sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {cart.lines.map((line) => (
              <li key={line.key}>
                <CartItem line={line} onQuantityChange={cart.setQuantity} onRemove={cart.remove} />
              </li>
            ))}
          </Stack>
        </Card>

        <Box sx={{ position: { md: 'sticky' }, top: { md: STICKY_TOP } }}>
          <OrderSummary
            totals={cart.totals}
            coupon={cart.coupon}
            couponWarning={cart.couponWarning}
            onApplyCoupon={cart.setCoupon}
            onRemoveCoupon={cart.clearCoupon}
            shipping={cart.settings?.shipping}
            actions={
              <>
                <Button
                  component={RouterLink}
                  href={paths.shop.checkout}
                  size="large"
                  variant="contained"
                  color="primary"
                  disabled={hasStockIssue}
                  endIcon={<Iconify icon="eva:arrow-forward-fill" />}
                  sx={{ height: 52 }}
                >
                  Proceed to Checkout
                </Button>
                <Button component={RouterLink} href={paths.shop.products} size="large" variant="outlined" color="inherit" startIcon={<Iconify icon="eva:arrow-back-fill" />}>
                  Continue Shopping
                </Button>
              </>
            }
          />
        </Box>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      <ShopBreadcrumbs links={[{ name: 'Home', href: paths.shop.root }, { name: 'Shopping Cart' }]} />
      <Typography variant="h2" component="h1" sx={{ mt: 2, mb: { xs: 3, md: 4 } }}>
        Shopping Cart
      </Typography>
      {content}
    </Container>
  );
}
