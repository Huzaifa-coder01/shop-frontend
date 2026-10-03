import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useParams, useSearchParams } from 'src/routes/hooks';

import { fPKR } from 'src/utils/currency';
import { fShopDateTime } from 'src/utils/formatters';
import { PAYMENT_METHODS, SHIPPING_METHODS } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { useConfirm, adminCardSx, AdminPageHeader } from 'src/components/shop/admin';
import { StatusChip, EmptyState, ErrorState, LoadingState, ProductMedia, OrderStatusTimeline } from 'src/components/shop/common';

import { getOrderActions } from 'src/features/orders/order-actions';
import { useGetOrderQuery, useGetProductsQuery, useGetSettingsQuery, useUpdateOrderStatusMutation, useUpdateOrderPaymentMutation } from 'src/store/Reducer/shop-api';

import { OrderInvoice } from './order-invoice';

function InfoCard({ title, icon, children, action }) {
  return (
    <Card sx={{ ...adminCardSx, p: 2.5 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Iconify icon={icon} sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle1" component="h2">
            {title}
          </Typography>
        </Stack>
        {action}
      </Stack>
      <Stack spacing={0.75}>{children}</Stack>
    </Card>
  );
}

const Line = ({ label, value }) => (
  <Stack direction="row" justifyContent="space-between" spacing={2}>
    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ textAlign: 'right', fontWeight: 500 }}>
      {value}
    </Typography>
  </Stack>
);

export function OrderDetailsView() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const { confirm, dialog } = useConfirm();
  const [note, setNote] = useState('');

  const { data: order, isLoading, isError, error, refetch } = useGetOrderQuery(id);
  const { data: products = [] } = useGetProductsQuery({ includeDrafts: true });
  const { data: settings } = useGetSettingsQuery();
  const [updateStatus, { isLoading: updating }] = useUpdateOrderStatusMutation();
  const [updatePayment] = useUpdateOrderPaymentMutation();

  useEffect(() => {
    if (order && searchParams.get('print') === '1') {
      const timer = setTimeout(() => window.print(), 400);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [order, searchParams]);

  if (isLoading) return <LoadingState label="Loading order…" />;
  if (isError && error?.status === 404) return <EmptyState title="Order not found" actionLabel="Back to orders" actionHref={paths.admin.orders.root} />;
  if (isError) return <ErrorState description={error?.message} onRetry={refetch} />;

  const productMap = new Map(products.map((p) => [String(p.id), p]));
  const actions = getOrderActions(order.status);

  const runAction = (action) => {
    const perform = async () => {
      const result = await updateStatus({ id: order.id, status: action.status, note: note.trim() || undefined });
      if (!result.error) setNote('');
      return result;
    };
    if (action.key === 'cancel') {
      confirm({
        title: `Cancel order ${order.id}?`,
        content: 'Items will be returned to stock and the customer should be informed. This cannot be undone.',
        confirmLabel: 'Cancel order',
        successMessage: 'Order cancelled',
        onConfirm: perform,
      });
      return;
    }
    perform().then((result) => (result.error ? toast.error(result.error.message) : toast.success(`Order marked as ${action.status}`)));
  };

  const togglePaid = async () => {
    const next = order.payment.status === 'Paid' ? 'Unpaid' : 'Paid';
    const result = await updatePayment({ id: order.id, status: next });
    if (result.error) toast.error(result.error.message);
    else toast.success(`Payment marked as ${next.toLowerCase()}`);
  };

  const whatsappLink = `https://wa.me/${order.customer.phone.replace(/\D/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(`Assalam o Alaikum ${order.customer.name}, this is New Insaf Cloth House regarding your order ${order.id}.`)}`;

  return (
    <>
      <AdminPageHeader
        title={
          <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" component="span">
            <span>Order {order.id}</span>
            <StatusChip status={order.status} />
          </Stack>
        }
        subtitle={`Placed ${fShopDateTime(order.createdAt)}`}
        links={[{ name: 'Orders', href: paths.admin.orders.root }, { name: order.id }]}
        actions={
          <>
            <Button variant="outlined" color="inherit" onClick={() => window.print()} startIcon={<Iconify icon="solar:printer-bold" />}>
              Print Invoice
            </Button>
            {actions.map((action) => (
              <LoadingButton
                key={action.key}
                loading={updating}
                variant={action.key === 'cancel' ? 'outlined' : 'contained'}
                color={action.key === 'cancel' ? 'error' : 'primary'}
                startIcon={<Iconify icon={action.icon} />}
                onClick={() => runAction(action)}
              >
                {action.label}
              </LoadingButton>
            ))}
          </>
        }
      />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 360px' }, alignItems: 'start' }}>
        <Stack spacing={3}>
          <Card sx={{ ...adminCardSx, p: { xs: 2, md: 3 } }}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
              Products ({order.items.length})
            </Typography>
            <Stack divider={<Divider sx={{ borderStyle: 'dashed' }} />}>
              {order.items.map((item) => {
                const product = productMap.get(String(item.productId));
                return (
                  <Stack key={`${item.productId}-${item.color}`} direction="row" spacing={2} alignItems="center" sx={{ py: 1.5 }}>
                    {product ? (
                      <ProductMedia product={product} ratio="3 / 4" sx={{ width: 52, borderRadius: 1, flexShrink: 0 }} />
                    ) : (
                      <Box sx={{ width: 52, height: 69, borderRadius: 1, bgcolor: 'background.neutral', flexShrink: 0 }} />
                    )}
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      {product ? (
                        <Link component={RouterLink} href={paths.admin.products.edit(product.id)} variant="subtitle2" color="inherit">
                          {item.name}
                        </Link>
                      ) : (
                        <Typography variant="subtitle2">{item.name} (deleted)</Typography>
                      )}
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        {item.sku} · {item.color}
                        <Box component="span" sx={{ display: { sm: 'none' } }}>
                          {' '}
                          · {item.quantity} × {fPKR(item.price)}
                        </Box>
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', whiteSpace: 'nowrap', display: { xs: 'none', sm: 'block' } }}>
                      {item.quantity} × {fPKR(item.price)}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ minWidth: { sm: 100 }, textAlign: 'right', flexShrink: 0, whiteSpace: 'nowrap' }}>
                      {fPKR(item.price * item.quantity)}
                    </Typography>
                  </Stack>
                );
              })}
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1} sx={{ ml: 'auto', maxWidth: 320 }}>
              <Line label="Subtotal" value={fPKR(order.subtotal)} />
              <Line label="Shipping" value={order.shippingFee ? fPKR(order.shippingFee) : 'Free'} />
              {!!order.discount && <Line label={`Discount${order.couponCode ? ` (${order.couponCode})` : ''}`} value={`− ${fPKR(order.discount)}`} />}
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="subtitle1">Total</Typography>
                <Typography variant="h6">{fPKR(order.total)}</Typography>
              </Stack>
            </Stack>
          </Card>

          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' }, alignItems: 'start' }}>
            <Card sx={{ ...adminCardSx, p: 3 }}>
              <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                Order timeline
              </Typography>
              <OrderStatusTimeline order={order} />
            </Card>

            <Card sx={{ ...adminCardSx, p: 3 }}>
              <Typography variant="h6" component="h2">
                Update status
              </Typography>
              {actions.length ? (
                <Stack spacing={2} sx={{ mt: 2 }}>
                  <TextField
                    label="Note for timeline (optional)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    multiline
                    minRows={2}
                    placeholder="e.g. Booked with TCS, tracking #12345"
                  />
                  {actions.map((action) => (
                    <LoadingButton
                      key={action.key}
                      loading={updating}
                      fullWidth
                      variant={action.key === 'cancel' ? 'outlined' : 'contained'}
                      color={action.key === 'cancel' ? 'error' : 'primary'}
                      startIcon={<Iconify icon={action.icon} />}
                      onClick={() => runAction(action)}
                    >
                      {action.label}
                    </LoadingButton>
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                  This order is {order.status.toLowerCase()} — no further status changes are possible.
                </Typography>
              )}
              {order.notes && (
                <Box sx={{ mt: 3, p: 2, borderRadius: 1.5, bgcolor: 'warning.lighter' }}>
                  <Typography variant="subtitle2">Customer note</Typography>
                  <Typography variant="body2">{order.notes}</Typography>
                </Box>
              )}
            </Card>
          </Box>
        </Stack>

        <Stack spacing={3}>
          <InfoCard
            title="Customer"
            icon="solar:user-rounded-bold-duotone"
            action={
              <Link component={RouterLink} href={paths.admin.customers.details(order.customerId)} variant="body2">
                View profile
              </Link>
            }
          >
            <Typography variant="subtitle2">{order.customer.name}</Typography>
            <Link href={`tel:${order.customer.phone}`} variant="body2">
              {order.customer.phone}
            </Link>
            {order.customer.email && (
              <Link href={`mailto:${order.customer.email}`} variant="body2" color="text.secondary">
                {order.customer.email}
              </Link>
            )}
            <Button
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              variant="soft"
              color="success"
              startIcon={<Iconify icon="ri:whatsapp-fill" />}
              sx={{ alignSelf: 'flex-start', mt: 1 }}
            >
              Message on WhatsApp
            </Button>
          </InfoCard>

          <InfoCard title="Shipping address" icon="solar:map-point-bold-duotone">
            <Typography variant="body2">{order.shipping.address}</Typography>
            <Typography variant="body2">{order.shipping.city}, Pakistan</Typography>
            <Divider sx={{ my: 1, borderStyle: 'dashed' }} />
            <Line label="Method" value={SHIPPING_METHODS.find((m) => m.value === order.shipping.method)?.label} />
            <Line label="Fee" value={order.shippingFee ? fPKR(order.shippingFee) : 'Free'} />
          </InfoCard>

          <InfoCard title="Payment" icon="solar:wallet-money-bold-duotone">
            <Line label="Method" value={PAYMENT_METHODS.find((m) => m.value === order.payment.method)?.label} />
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Status
              </Typography>
              <StatusChip status={order.payment.status} />
            </Stack>
            <Line label="Amount" value={fPKR(order.total)} />
            {order.status !== 'Cancelled' && order.payment.status !== 'Refunded' && (
              <Button size="small" variant="outlined" color="inherit" onClick={togglePaid} sx={{ mt: 1 }} startIcon={<Iconify icon="solar:wallet-money-linear" />}>
                Mark as {order.payment.status === 'Paid' ? 'unpaid' : 'paid'}
              </Button>
            )}
          </InfoCard>
        </Stack>
      </Box>

      <OrderInvoice order={order} store={settings?.store} />
      {dialog}
    </>
  );
}
