import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import LinearProgress from '@mui/material/LinearProgress';

import { fPKR } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';

import { useValidateCouponMutation } from 'src/store/Reducer/shop-api';

// ----------------------------------------------------------------------

function SummaryRow({ label, value, emphasis, color }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="baseline">
      <Typography variant={emphasis ? 'subtitle1' : 'body2'} sx={{ color: emphasis ? 'text.primary' : 'text.secondary' }}>
        {label}
      </Typography>
      <Typography variant={emphasis ? 'h5' : 'subtitle2'} component="span" sx={{ color }}>
        {value}
      </Typography>
    </Stack>
  );
}

function CouponField({ coupon, subtotal, onApply, onRemove, warning }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [validate, { isLoading }] = useValidateCouponMutation();

  const apply = async () => {
    if (!code.trim()) return;
    setError('');
    const result = await validate({ code, subtotal });
    if (result.error) setError(result.error.message);
    else {
      onApply(result.data);
      setCode('');
    }
  };

  if (coupon) {
    return (
      <Stack spacing={1}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Chip
            icon={<Iconify icon="solar:ticket-sale-bold" width={18} />}
            label={coupon.code}
            color={warning ? 'default' : 'success'}
            variant="soft"
            onDelete={onRemove}
            deleteIcon={<Iconify icon="mingcute:close-line" aria-label={`Remove coupon ${coupon.code}`} />}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {coupon.type === 'percentage' ? `${coupon.value}% off` : `${fPKR(coupon.value)} off`}
          </Typography>
        </Stack>
        {warning && (
          <Typography variant="caption" sx={{ color: 'warning.dark' }} role="status">
            {warning}
          </Typography>
        )}
      </Stack>
    );
  }

  return (
    <Stack
      component="form"
      direction="row"
      spacing={1}
      alignItems="flex-start"
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
    >
      <TextField
        size="small"
        fullWidth
        label="Coupon code"
        value={code}
        onChange={(event) => setCode(event.target.value.toUpperCase())}
        error={!!error}
        helperText={error || 'Try INSAF10 or WELCOME500'}
        inputProps={{ autoCapitalize: 'characters' }}
      />
      <LoadingButton type="submit" variant="outlined" color="primary" loading={isLoading} sx={{ height: 40, flexShrink: 0 }}>
        Apply
      </LoadingButton>
    </Stack>
  );
}

export function OrderSummary({ totals, coupon, couponWarning, onApplyCoupon, onRemoveCoupon, showCoupon = true, shipping, lines, actions, footer, title = 'Order Summary', sx }) {
  const freeThreshold = shipping?.freeShippingThreshold;
  const progress = freeThreshold ? Math.min(100, (totals.subtotal / freeThreshold) * 100) : 0;

  return (
    <Card
      sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 2, boxShadow: 'none', border: (theme) => `solid 1px ${theme.vars.palette.divider}`, ...sx }}
      component="section"
      aria-label={title}
    >
      <Typography variant="h5" component="h2" sx={{ mb: 2.5, fontFamily: (theme) => theme.typography.h3.fontFamily }}>
        {title}
      </Typography>

      {lines}

      <Stack spacing={1.5}>
        <SummaryRow label={`Subtotal (${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'})`} value={fPKR(totals.subtotal)} />
        <SummaryRow
          label="Shipping"
          value={totals.subtotal ? (totals.shippingFee ? fPKR(totals.shippingFee) : 'Free') : '—'}
          color={totals.subtotal && !totals.shippingFee ? 'success.main' : undefined}
        />
        <SummaryRow label="Discount" value={totals.discount ? `− ${fPKR(totals.discount)}` : '—'} color={totals.discount ? 'error.main' : undefined} />
        {!!totals.tax && <SummaryRow label="Tax" value={fPKR(totals.tax)} />}
      </Stack>

      {freeThreshold > 0 && totals.subtotal > 0 && (
        <Box sx={{ mt: 2 }}>
          {totals.freeShippingRemaining > 0 ? (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Add <strong>{fPKR(totals.freeShippingRemaining)}</strong> more for free shipping
            </Typography>
          ) : (
            <Typography variant="caption" sx={{ color: 'success.dark', fontWeight: 600 }}>
              You’ve unlocked free shipping!
            </Typography>
          )}
          <LinearProgress
            variant="determinate"
            value={progress}
            color={progress >= 100 ? 'success' : 'secondary'}
            sx={{ mt: 0.75, height: 6, borderRadius: 1 }}
            aria-label="Progress towards free shipping"
          />
        </Box>
      )}

      {showCoupon && (
        <Box sx={{ mt: 2.5 }}>
          <CouponField coupon={coupon} subtotal={totals.subtotal} onApply={onApplyCoupon} onRemove={onRemoveCoupon} warning={couponWarning} />
        </Box>
      )}

      <Divider sx={{ my: 2.5, borderStyle: 'dashed' }} />

      <SummaryRow label="Total" value={fPKR(totals.total)} emphasis />
      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', textAlign: 'right', mt: 0.5 }}>
        Inclusive of all taxes
      </Typography>

      {actions && (
        <Stack spacing={1.5} sx={{ mt: 3 }}>
          {actions}
        </Stack>
      )}

      {footer ?? (
        <Alert severity="info" icon={<Iconify icon="solar:hand-money-bold-duotone" />} sx={{ mt: 2.5, bgcolor: 'background.neutral', color: 'text.secondary' }}>
          Cash on Delivery available nationwide.
        </Alert>
      )}
    </Card>
  );
}
