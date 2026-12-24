import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from '@mui/material/Autocomplete';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { fPKR } from 'src/utils/currency';
import { PAKISTAN_CITIES } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { CartItem, OrderSummary } from 'src/components/shop/ecommerce';
import { EmptyState, LoadingState, ShopBreadcrumbs } from 'src/components/shop/common';

import { useCart } from 'src/features/cart/use-cart';
import { STICKY_TOP } from 'src/layouts/store/config-layout';
import { getShippingFee } from 'src/features/cart/pricing';
import { useCreateOrderMutation } from 'src/store/Reducer/shop-api';
import { selectSavedCustomer, saveCustomerDetails, forgetCustomerDetails } from 'src/store/slices/browsing-slice';

import { OptionCard } from './option-card';
import { EMPTY_CHECKOUT, CheckoutSchema } from './checkout-schema';

const STORE_CITY = 'Lahore';

function StepCard({ step, title, subtitle, children }) {
  return (
    <Card
      component="section"
      aria-labelledby={`step-${step}`}
      sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'primary.main',
            color: 'common.white',
            typography: 'subtitle2',
            flexShrink: 0,
          }}
        >
          {step}
        </Box>
        <Box>
          <Typography id={`step-${step}`} variant="h6" component="h2">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      </Stack>
      {children}
    </Card>
  );
}

export function CheckoutView() {
  const router = useRouter();
  const dispatch = useDispatch();
  const cart = useCart();
  const saved = useSelector(selectSavedCustomer);
  const [createOrder] = useCreateOrderMutation();
  const [submitError, setSubmitError] = useState('');

  const shipping = cart.settings?.shipping;
  const payment = cart.settings?.payment;

  const methods = useForm({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: { ...EMPTY_CHECKOUT, ...saved, shippingMethod: cart.shippingMethod },
    mode: 'onTouched',
  });
  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting, isDirty, submitCount, errors },
  } = methods;

  // The order button sits below the form, so bring the first field that needs fixing back into view
  useEffect(() => {
    if (!submitCount || !Object.keys(errors).length) return;
    const field = document.querySelector('form [aria-invalid="true"]');
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: 'center' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitCount]);

  // Saved details load asynchronously (persisted store) — apply them if the shopper hasn't typed yet
  useEffect(() => {
    if (saved && !isDirty) reset({ ...EMPTY_CHECKOUT, ...saved, shippingMethod: cart.shippingMethod });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saved]);

  const [city, shippingMethod] = useWatch({ control, name: ['city', 'shippingMethod'] });

  useEffect(() => {
    if (!city) return;
    setValue('shippingMethod', city.trim().toLowerCase() === STORE_CITY.toLowerCase() ? 'standard' : 'nationwide');
  }, [city, setValue]);

  const { setShipping, shippingMethod: cartShippingMethod } = cart;
  useEffect(() => {
    if (shippingMethod && shippingMethod !== cartShippingMethod) setShipping(shippingMethod);
  }, [shippingMethod, cartShippingMethod, setShipping]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError('');
    const { rememberMe, shippingMethod: method, paymentMethod, notes, ...customer } = values;

    const result = await createOrder({
      customer,
      shippingMethod: method,
      paymentMethod,
      notes,
      couponCode: cart.couponWarning ? null : cart.coupon?.code,
      items: cart.lines.map((line) => ({ productId: line.productId, quantity: line.quantity, color: line.color })),
    });

    if (result.error) {
      setSubmitError(result.error.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    dispatch(rememberMe ? saveCustomerDetails(customer) : forgetCustomerDetails());
    // Navigate first so the page never flashes an "empty cart" state
    router.replace(paths.shop.orderConfirmation(result.data.id));
    cart.clear();
    toast.success('Order placed successfully!');
  });

  if (cart.isLoading) return <LoadingState label="Preparing checkout…" />;

  if (cart.isEmpty) {
    return (
      <Container sx={{ py: 6 }}>
        <EmptyState
          icon="solar:bag-4-linear"
          title="Your cart is empty"
          description="Add some fabrics to your cart before checking out."
          actionLabel="Browse Fabrics"
          actionHref={paths.shop.products}
        />
      </Container>
    );
  }

  const feeLabel = (method) => {
    const fee = getShippingFee({ subtotal: cart.totals.subtotal, method, shipping });
    return fee ? fPKR(fee) : 'Free';
  };

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      <ShopBreadcrumbs links={[{ name: 'Home', href: paths.shop.root }, { name: 'Cart', href: paths.shop.cart }, { name: 'Checkout' }]} />
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 2, mb: { xs: 3, md: 4 } }}>
        <Typography variant="h2" component="h1">
          Checkout
        </Typography>
        <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: 'success.dark', display: { xs: 'none', sm: 'flex' } }}>
          <Iconify icon="solar:shield-check-bold" />
          <Typography variant="subtitle2">Secure checkout</Typography>
        </Stack>
      </Stack>

      {submitError && (
        <Alert severity="error" sx={{ mb: 3 }} role="alert">
          {submitError}
        </Alert>
      )}

      <Box
        sx={{ display: 'grid', gap: { xs: 3, md: 4 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 360px', lg: 'minmax(0, 1fr) 400px' }, alignItems: 'start' }}
      >
        <Form methods={methods} onSubmit={onSubmit}>
          <Stack spacing={3}>
            <StepCard step={1} title="Contact information" subtitle="We’ll call to confirm your order before dispatch">
              <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Field.Text name="fullName" label="Full name *" inputProps={{ autoComplete: 'name' }} />
                <Field.Text name="phone" label="Phone number *" placeholder="0300-1234567" type="tel" inputProps={{ autoComplete: 'tel', inputMode: 'tel' }} />
                <Field.Text
                  name="email"
                  label="Email (optional)"
                  type="email"
                  helperText="For your order receipt"
                  inputProps={{ autoComplete: 'email' }}
                  sx={{ gridColumn: { sm: 'span 2' } }}
                />
              </Box>
            </StepCard>

            <StepCard step={2} title="Delivery address" subtitle="Delivering all over Pakistan">
              <Stack spacing={2}>
                <Controller
                  name="city"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <Autocomplete
                      freeSolo
                      autoSelect
                      options={PAKISTAN_CITIES}
                      value={field.value}
                      onChange={(_, value) => field.onChange(value ?? '')}
                      onBlur={field.onBlur}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="City *"
                          error={!!error}
                          helperText={error?.message ?? 'Start typing to search, or enter your town'}
                          inputProps={{ ...params.inputProps, autoComplete: 'address-level2' }}
                        />
                      )}
                    />
                  )}
                />
                <Field.Text
                  name="address"
                  label="Complete address *"
                  placeholder="House #, street, area, nearby landmark"
                  multiline
                  minRows={2}
                  inputProps={{ autoComplete: 'street-address' }}
                />
                <Field.Text name="notes" label="Order notes (optional)" placeholder="e.g. Please call before delivery" multiline minRows={2} />
              </Stack>
            </StepCard>

            <StepCard step={3} title="Delivery method">
              <Controller
                name="shippingMethod"
                control={control}
                render={({ field }) => (
                  <Stack spacing={1.5} role="radiogroup" aria-label="Delivery method">
                    <OptionCard
                      name="shippingMethod"
                      value="standard"
                      checked={field.value === 'standard'}
                      onChange={field.onChange}
                      icon="solar:box-linear"
                      title="Standard Delivery"
                      description={`Within ${STORE_CITY} · ${shipping?.standardDays ?? '2-3 working days'}`}
                      extra={feeLabel('standard')}
                    />
                    <OptionCard
                      name="shippingMethod"
                      value="nationwide"
                      checked={field.value === 'nationwide'}
                      onChange={field.onChange}
                      icon="solar:delivery-linear"
                      title="Nationwide Delivery"
                      description={`All over Pakistan · ${shipping?.nationwideDays ?? '3-5 working days'}`}
                      extra={feeLabel('nationwide')}
                    />
                  </Stack>
                )}
              />
            </StepCard>

            <StepCard step={4} title="Payment">
              <Controller
                name="paymentMethod"
                control={control}
                render={({ field }) => (
                  <Stack spacing={1.5} role="radiogroup" aria-label="Payment method">
                    <OptionCard
                      name="paymentMethod"
                      value="COD"
                      checked={field.value === 'COD'}
                      onChange={field.onChange}
                      disabled={payment && !payment.codEnabled}
                      icon="solar:hand-money-linear"
                      title="Cash on Delivery"
                      description="Pay in cash when your parcel arrives"
                    />
                    <OptionCard
                      name="paymentMethod"
                      value="Online"
                      checked={field.value === 'Online'}
                      onChange={field.onChange}
                      disabled={!payment?.onlineEnabled}
                      icon="solar:card-linear"
                      title="Online Payment"
                      description={payment?.onlineEnabled ? 'Card, JazzCash or Easypaisa' : 'Coming soon — card, JazzCash & Easypaisa'}
                    />
                  </Stack>
                )}
              />
              {payment?.bankTransferEnabled && (
                <Alert severity="info" variant="outlined" sx={{ mt: 2 }}>
                  Prefer bank transfer? After placing your order, send payment to: <strong>{payment.bankDetails}</strong>
                </Alert>
              )}
              <Divider sx={{ my: 2 }} />
              <Field.Checkbox name="rememberMe" label="Save my details on this device for faster checkout next time" />
            </StepCard>
          </Stack>
        </Form>

        <Box sx={{ position: { md: 'sticky' }, top: { md: STICKY_TOP } }}>
          <OrderSummary
            totals={cart.totals}
            coupon={cart.coupon}
            couponWarning={cart.couponWarning}
            onApplyCoupon={cart.setCoupon}
            onRemoveCoupon={cart.clearCoupon}
            shipping={shipping}
            lines={
              <Box sx={{ mb: 2, borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
                <Box sx={{ maxHeight: { md: 400 }, overflowY: 'auto', pb: 1 }}>
                  {cart.lines.map((line) => (
                    <CartItem key={line.key} compact line={line} />
                  ))}
                </Box>
              </Box>
            }
            actions={
              <>
                <LoadingButton onClick={onSubmit} size="large" variant="contained" color="primary" loading={isSubmitting} sx={{ height: 54 }}>
                  Place Order · {fPKR(cart.totals.total)}
                </LoadingButton>
                <Button component={RouterLink} href={paths.shop.cart} color="inherit" startIcon={<Iconify icon="eva:arrow-back-fill" />}>
                  Back to cart
                </Button>
              </>
            }
          />
        </Box>
      </Box>
    </Container>
  );
}
