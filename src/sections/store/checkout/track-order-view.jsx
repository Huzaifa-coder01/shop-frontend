import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useSearchParams } from 'src/routes/hooks';

import { normalizePhone } from 'src/utils/formatters';

import { Iconify } from 'src/components/iconify';
import { GoldDivider, ShopBreadcrumbs, OrderStatusTimeline } from 'src/components/shop/common';

import { useLazyGetOrderQuery } from 'src/store/Reducer/shop-api';

import { OrderSummaryCard } from './order-summary-card';

export function TrackOrderView() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('order') ?? '');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);
  const [fetchOrder, { isFetching }] = useLazyGetOrderQuery();

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setOrder(null);

    const id = orderId.trim().toUpperCase();
    if (!id || !phone.trim()) {
      setError('Please enter both your order number and phone number.');
      return;
    }

    const result = await fetchOrder(id);
    // Only reveal order details when the phone number matches (protects customer privacy)
    if (result.error || normalizePhone(result.data.customer.phone) !== normalizePhone(phone)) {
      setError('We couldn’t find an order with these details. Please check your order number and phone number.');
      return;
    }
    setOrder(result.data);
  };

  return (
    <Container maxWidth="md" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      <ShopBreadcrumbs links={[{ name: 'Home', href: paths.shop.root }, { name: 'Track My Order' }]} />

      <Box sx={{ mt: 2, mb: 4 }}>
        <Typography variant="h2" component="h1">
          Track My Order
        </Typography>
        <GoldDivider align="left" sx={{ my: 1.5 }} />
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Enter the order number from your confirmation (e.g. NIC-1001) and the phone number used at checkout.
        </Typography>
      </Box>

      <Card
        component="form"
        onSubmit={onSubmit}
        noValidate
        sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'flex-start' }}>
          <TextField
            fullWidth
            label="Order number"
            placeholder="NIC-1001"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            inputProps={{ autoCapitalize: 'characters' }}
          />
          <TextField
            fullWidth
            label="Phone number"
            placeholder="0300-1234567"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputProps={{ autoComplete: 'tel', inputMode: 'tel' }}
          />
          <LoadingButton
            type="submit"
            loading={isFetching}
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Iconify icon="solar:magnifer-bold" />}
            sx={{ height: 54, flexShrink: 0, px: 3 }}
          >
            Track
          </LoadingButton>
        </Stack>
        {error && (
          <Alert severity="warning" sx={{ mt: 2 }} role="alert">
            {error}
          </Alert>
        )}
      </Card>

      {order && (
        <Box sx={{ mt: 4, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1.3fr' }, alignItems: 'start' }} aria-live="polite">
          <Card sx={{ p: 3, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
              Delivery progress
            </Typography>
            <OrderStatusTimeline order={order} />
          </Card>
          <OrderSummaryCard order={order} />
        </Box>
      )}
    </Container>
  );
}
