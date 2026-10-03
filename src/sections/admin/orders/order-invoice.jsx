import { createPortal } from 'react-dom';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import GlobalStyles from '@mui/material/GlobalStyles';

import { fPKR } from 'src/utils/currency';
import { BRAND, PAYMENT_METHODS, SHIPPING_METHODS } from 'src/utils/constants';
import { fShopDate } from 'src/utils/formatters';

// ----------------------------------------------------------------------
// Print-only invoice. Rendered into <body> and shown only by window.print().

const printStyles = (
  <GlobalStyles
    styles={{
      '@media screen': { '#order-invoice': { display: 'none' } },
      '@media print': {
        'body > *:not(#order-invoice)': { display: 'none !important' },
        '#order-invoice': { display: 'block' },
        '@page': { margin: '16mm' },
      },
    }}
  />
);

export function OrderInvoice({ order, store }) {
  const row = (label, value, bold) => (
    <TableRow>
      <TableCell colSpan={3} align="right" sx={{ border: 0, py: 0.5, fontWeight: bold ? 700 : 400 }}>
        {label}
      </TableCell>
      <TableCell align="right" sx={{ border: 0, py: 0.5, fontWeight: bold ? 700 : 400 }}>
        {value}
      </TableCell>
    </TableRow>
  );

  return createPortal(
    <Box id="order-invoice" sx={{ color: '#000', bgcolor: '#fff', fontFamily: 'inherit', p: 2 }}>
      {printStyles}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h4">{store?.name ?? BRAND.name}</Typography>
          <Typography variant="body2">{store?.address}</Typography>
          <Typography variant="body2">
            {store?.phone} · {store?.email}
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="h5">INVOICE</Typography>
          <Typography variant="body2">#{order.id}</Typography>
          <Typography variant="body2">Date: {fShopDate(order.createdAt)}</Typography>
          <Typography variant="body2">Status: {order.status}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 6, mb: 3 }}>
        <Box>
          <Typography variant="subtitle2">Bill / Ship to</Typography>
          <Typography variant="body2">{order.customer.name}</Typography>
          <Typography variant="body2">{order.customer.phone}</Typography>
          <Typography variant="body2">
            {order.shipping.address}, {order.shipping.city}
          </Typography>
        </Box>
        <Box>
          <Typography variant="subtitle2">Delivery & payment</Typography>
          <Typography variant="body2">{SHIPPING_METHODS.find((m) => m.value === order.shipping.method)?.label}</Typography>
          <Typography variant="body2">
            {PAYMENT_METHODS.find((m) => m.value === order.payment.method)?.label} ({order.payment.status})
          </Typography>
        </Box>
      </Box>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Item</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">Qty</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {order.items.map((item) => (
            <TableRow key={`${item.productId}-${item.color}`}>
              <TableCell>
                {item.name}
                <br />
                <small>
                  {item.sku} · {item.color}
                </small>
              </TableCell>
              <TableCell align="right">{fPKR(item.price)}</TableCell>
              <TableCell align="right">{item.quantity}</TableCell>
              <TableCell align="right">{fPKR(item.price * item.quantity)}</TableCell>
            </TableRow>
          ))}
          {row('Subtotal', fPKR(order.subtotal))}
          {row('Shipping', order.shippingFee ? fPKR(order.shippingFee) : 'Free')}
          {!!order.discount && row(`Discount${order.couponCode ? ` (${order.couponCode})` : ''}`, `- ${fPKR(order.discount)}`)}
          {row('Total', fPKR(order.total), true)}
        </TableBody>
      </Table>

      <Typography variant="body2" sx={{ mt: 6, textAlign: 'center' }}>
        Thank you for shopping with {store?.name ?? BRAND.name}!
      </Typography>
    </Box>,
    document.body
  );
}
