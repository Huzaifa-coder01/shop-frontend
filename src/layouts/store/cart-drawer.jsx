import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fPKR } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';
import { EmptyState } from 'src/components/shop/common';
import { CartItem } from 'src/components/shop/ecommerce';

import { useCart } from 'src/features/cart/use-cart';
import { closeCartDrawer, selectCartDrawerOpen } from 'src/store/slices/cart-slice';

// ----------------------------------------------------------------------

function CartDrawerContent({ onClose }) {
  const cart = useCart();
  const { totals } = cart;
  const threshold = cart.settings?.shipping?.freeShippingThreshold;

  if (cart.isEmpty) {
    return (
      <EmptyState
        icon="solar:bag-4-linear"
        title="Your cart is empty"
        description="Browse our latest lawn, khaddar and chiffon suits."
        actionLabel="Start Shopping"
        actionHref={paths.shop.products}
        sx={{ flexGrow: 1 }}
      />
    );
  }

  return (
    <>
      {threshold > 0 && (
        <Box sx={{ px: 2.5, py: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="caption" sx={{ display: 'block', mb: 0.75, color: totals.freeShippingRemaining ? 'text.secondary' : 'success.dark', fontWeight: 600 }}>
            {totals.freeShippingRemaining ? `You're ${fPKR(totals.freeShippingRemaining)} away from free shipping` : '🎉 You’ve unlocked free shipping!'}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={Math.min(100, (totals.subtotal / threshold) * 100)}
            color={totals.freeShippingRemaining ? 'secondary' : 'success'}
            sx={{ height: 6, borderRadius: 1 }}
            aria-label="Progress towards free shipping"
          />
        </Box>
      )}

      <Stack component="ul" divider={<Divider sx={{ borderStyle: 'dashed' }} />} sx={{ listStyle: 'none', m: 0, px: 2.5, flexGrow: 1, overflowY: 'auto' }}>
        {cart.lines.map((line) => (
          <li key={line.key}>
            <CartItem compact line={line} onQuantityChange={cart.setQuantity} onRemove={cart.remove} />
          </li>
        ))}
      </Stack>

      <Box sx={{ p: 2.5, borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
          <Typography variant="subtitle1">Subtotal</Typography>
          <Typography variant="subtitle1">{fPKR(totals.subtotal)}</Typography>
        </Stack>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Shipping and discounts calculated at checkout.
        </Typography>
        <Stack spacing={1} sx={{ mt: 2 }}>
          <Button
            component={RouterLink}
            href={paths.shop.checkout}
            onClick={onClose}
            size="large"
            variant="contained"
            color="primary"
            endIcon={<Iconify icon="eva:arrow-forward-fill" />}
          >
            Checkout · {fPKR(totals.total)}
          </Button>
          <Button component={RouterLink} href={paths.shop.cart} onClick={onClose} size="large" variant="outlined" color="inherit">
            View Cart
          </Button>
        </Stack>
      </Box>
    </>
  );
}

export function CartDrawer() {
  const dispatch = useDispatch();
  const open = useSelector(selectCartDrawerOpen);
  const onClose = () => dispatch(closeCartDrawer());

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: 400, maxWidth: '100vw' } }} aria-labelledby="cart-drawer-title">
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 2, borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Iconify icon="solar:bag-4-bold-duotone" sx={{ color: 'primary.main' }} />
          <Typography id="cart-drawer-title" variant="h6" component="h2">
            Your Cart
          </Typography>
        </Stack>
        <IconButton onClick={onClose} aria-label="Close cart">
          <Iconify icon="mingcute:close-line" />
        </IconButton>
      </Stack>

      {open && <CartDrawerContent onClose={onClose} />}
    </Drawer>
  );
}
