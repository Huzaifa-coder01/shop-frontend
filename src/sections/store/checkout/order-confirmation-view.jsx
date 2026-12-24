import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { ErrorState, EmptyState, LoadingState, OrderStatusTimeline } from 'src/components/shop/common';

import { useGetOrderQuery, useGetSettingsQuery } from 'src/store/Reducer/shop-api';

import { OrderSummaryCard } from './order-summary-card';

export function OrderConfirmationView() {
  const { id } = useParams();
  const { data: order, isLoading, isError, error, refetch } = useGetOrderQuery(id);
  const { data: settings } = useGetSettingsQuery();

  if (isLoading) return <LoadingState label="Loading your order…" />;
  if (isError && error?.status === 404)
    return <EmptyState title="Order not found" description="We couldn't find this order." actionLabel="Continue Shopping" actionHref={paths.shop.products} />;
  if (isError) return <ErrorState onRetry={refetch} description={error?.message} />;

  const firstName = order.customer.name.split(' ')[0];

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Stack alignItems="center" textAlign="center" spacing={1.5} sx={{ mb: 5 }}>
        <Box sx={{ width: 88, height: 88, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'success.lighter', color: 'success.dark' }}>
          <Iconify icon="solar:check-circle-bold" width={52} />
        </Box>
        <Typography variant="h3" component="h1">
          Shukriya, {firstName}!
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520 }}>
          Your order <strong>{order.id}</strong> has been placed. Our team will call you on <strong>{order.customer.phone}</strong> to confirm it before dispatch.
        </Typography>
      </Stack>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1.4fr 1fr' }, alignItems: 'start' }}>
        <OrderSummaryCard order={order} />

        <Stack spacing={3}>
          <Card sx={{ p: 3, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
              What happens next
            </Typography>
            <OrderStatusTimeline order={order} />
          </Card>

          <Card sx={{ p: 3, borderRadius: 2, boxShadow: 'none', bgcolor: 'background.neutral' }}>
            <Typography variant="subtitle2">Need help with your order?</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Call us on {settings?.store?.phone ?? 'our helpline'} and mention your order number.
            </Typography>
          </Card>
        </Stack>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center" sx={{ mt: 5 }}>
        <Button component={RouterLink} href={paths.shop.products} size="large" variant="contained" color="primary">
          Continue Shopping
        </Button>
        <Button
          component={RouterLink}
          href={`${paths.shop.trackOrder}?order=${order.id}`}
          size="large"
          variant="outlined"
          color="primary"
          startIcon={<Iconify icon="solar:delivery-linear" />}
        >
          Track this order
        </Button>
      </Stack>
    </Container>
  );
}
