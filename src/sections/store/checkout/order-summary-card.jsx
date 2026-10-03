import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { fPKR } from 'src/utils/currency';
import { PAYMENT_METHODS, SHIPPING_METHODS } from 'src/utils/constants';

import { StatusChip } from 'src/components/shop/common';

// ----------------------------------------------------------------------
// Read-only order details shown to customers (confirmation & tracking).

const Row = ({ label, value, strong }) => (
  <Stack direction="row" justifyContent="space-between" spacing={2}>
    <Typography variant={strong ? 'subtitle1' : 'body2'} sx={{ color: strong ? 'text.primary' : 'text.secondary' }}>
      {label}
    </Typography>
    <Typography variant={strong ? 'subtitle1' : 'subtitle2'} sx={{ textAlign: 'right' }}>
      {value}
    </Typography>
  </Stack>
);

export function OrderSummaryCard({ order }) {
  return (
    <Card sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" component="h2">
          Order {order.id}
        </Typography>
        <StatusChip status={order.status} />
      </Stack>

      <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {order.items.map((item) => (
          <Stack component="li" key={`${item.productId}-${item.color}`} direction="row" justifyContent="space-between" spacing={2}>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2">{item.name}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {item.color} · Qty {item.quantity} × {fPKR(item.price)}
              </Typography>
            </Box>
            <Typography variant="subtitle2">{fPKR(item.price * item.quantity)}</Typography>
          </Stack>
        ))}
      </Stack>

      <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

      <Stack spacing={1}>
        <Row label="Subtotal" value={fPKR(order.subtotal)} />
        <Row label="Shipping" value={order.shippingFee ? fPKR(order.shippingFee) : 'Free'} />
        {!!order.discount && <Row label={`Discount${order.couponCode ? ` (${order.couponCode})` : ''}`} value={`− ${fPKR(order.discount)}`} />}
        <Row label="Total" value={fPKR(order.total)} strong />
      </Stack>

      <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            Deliver to
          </Typography>
          <Typography variant="subtitle2">{order.customer.name}</Typography>
          <Typography variant="body2">{order.customer.phone}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {order.shipping.address}, {order.shipping.city}
          </Typography>
        </Box>
        <Box>
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            Delivery & payment
          </Typography>
          <Typography variant="body2">{SHIPPING_METHODS.find((m) => m.value === order.shipping.method)?.label}</Typography>
          <Typography variant="body2">{PAYMENT_METHODS.find((m) => m.value === order.payment.method)?.label}</Typography>
          <StatusChip status={order.payment.status} variant="outlined" sx={{ mt: 0.5 }} />
        </Box>
      </Box>
    </Card>
  );
}
