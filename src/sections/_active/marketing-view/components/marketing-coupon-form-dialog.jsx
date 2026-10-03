import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

import { COUPON_APPLIES_TO_OPTIONS, DISCOUNT_TYPE_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_COUPON = {
  code: '',
  description: '',
  discountType: 'Percentage',
  discountValue: 10,
  minOrderValue: 0,
  maxDiscount: 0,
  appliesTo: 'All Bookings',
  usageLimitTotal: 1000,
  usageLimitPerUser: 1,
  startDate: null,
  expiryDate: null,
};

const SELECTABLE_APPLIES_TO = COUPON_APPLIES_TO_OPTIONS.filter((option) => option.value !== 'all');

export function MarketingCouponFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_COUPON);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_COUPON;

    setValues({
      ...source,
      startDate: source.startDate ? dayjs(source.startDate) : null,
      expiryDate: source.expiryDate ? dayjs(source.expiryDate) : null,
    });
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    const { value } = event.target;

    setValues((prev) => ({ ...prev, [field]: field === 'code' ? value.toUpperCase().replace(/\s/g, '') : value }));
  };

  const handleDateChange = (field) => (value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const isPercentage = values.discountType === 'Percentage';
  const isFreeServiceFee = values.discountType === 'Free Service Fee';

  const handleSubmit = () => {
    const payload = {
      ...values,
      code: values.code.trim(),
      description: values.description.trim(),
      discountValue: Number(values.discountValue),
      minOrderValue: Number(values.minOrderValue),
      maxDiscount: Number(values.maxDiscount),
      usageLimitTotal: Number(values.usageLimitTotal),
      usageLimitPerUser: Number(values.usageLimitPerUser),
    };

    if (!payload.code) {
      setError('A coupon code is required.');
      return;
    }

    if (!/^[A-Z0-9_-]{3,20}$/.test(payload.code)) {
      setError('Codes must be 3-20 characters, using letters, numbers, hyphens or underscores.');
      return;
    }

    if (!payload.description) {
      setError('A short description is required.');
      return;
    }

    if (!isFreeServiceFee && (Number.isNaN(payload.discountValue) || payload.discountValue <= 0)) {
      setError('The discount value must be greater than zero.');
      return;
    }

    if (isPercentage && payload.discountValue > 100) {
      setError('A percentage discount cannot exceed 100%.');
      return;
    }

    if (payload.minOrderValue < 0 || payload.maxDiscount < 0) {
      setError('Minimum order value and maximum discount cannot be negative.');
      return;
    }

    if (!Number.isInteger(payload.usageLimitTotal) || payload.usageLimitTotal < 1) {
      setError('The total usage limit must be at least 1.');
      return;
    }

    if (!Number.isInteger(payload.usageLimitPerUser) || payload.usageLimitPerUser < 1) {
      setError('The per-user usage limit must be at least 1.');
      return;
    }

    if (payload.usageLimitPerUser > payload.usageLimitTotal) {
      setError('The per-user limit cannot be higher than the total usage limit.');
      return;
    }

    if (mode === 'edit' && payload.usageLimitTotal < (initialValues?.usedCount || 0)) {
      setError(`This code has already been redeemed ${initialValues.usedCount} times — the total limit cannot be lower than that.`);
      return;
    }

    if (!values.startDate || !values.expiryDate) {
      setError('Both a start date and an expiry date are required.');
      return;
    }

    if (dayjs(values.expiryDate).isBefore(dayjs(values.startDate))) {
      setError('The expiry date cannot be before the start date.');
      return;
    }

    const result = onSave({
      ...payload,
      startDate: dayjs(values.startDate).toISOString(),
      expiryDate: dayjs(values.expiryDate).toISOString(),
    });

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this coupon.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit coupon' : 'Create coupon'}</DialogTitle>

      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Code & discount
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField
            label="Coupon code"
            value={values.code}
            onChange={handleChange('code')}
            fullWidth
            disabled={mode === 'edit'}
            helperText={mode === 'edit' ? 'A code cannot be changed once it has been issued.' : 'Uppercase, no spaces.'}
          />

          <TextField select label="Applies to" value={values.appliesTo} onChange={handleChange('appliesTo')} fullWidth>
            {SELECTABLE_APPLIES_TO.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField label="Description" value={values.description} onChange={handleChange('description')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

          <TextField select label="Discount type" value={values.discountType} onChange={handleChange('discountType')} fullWidth>
            {DISCOUNT_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Discount value"
            type="number"
            value={values.discountValue}
            onChange={handleChange('discountValue')}
            fullWidth
            disabled={isFreeServiceFee}
            helperText={isFreeServiceFee ? 'The whole service fee is waived.' : ''}
            slotProps={{
              input: {
                endAdornment: isPercentage ? <InputAdornment position="end">%</InputAdornment> : undefined,
                startAdornment: values.discountType === 'Fixed Amount' ? <InputAdornment position="start">$</InputAdornment> : undefined,
              },
              htmlInput: { min: 0, step: isPercentage ? 1 : 0.01 },
            }}
          />

          <TextField
            label="Minimum order value"
            type="number"
            value={values.minOrderValue}
            onChange={handleChange('minOrderValue')}
            fullWidth
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              htmlInput: { min: 0, step: 1 },
            }}
          />

          <TextField
            label="Maximum discount"
            type="number"
            value={values.maxDiscount}
            onChange={handleChange('maxDiscount')}
            fullWidth
            helperText="Caps the amount taken off a single booking."
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              htmlInput: { min: 0, step: 1 },
            }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Usage limits & validity
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField
            label="Total redemptions allowed"
            type="number"
            value={values.usageLimitTotal}
            onChange={handleChange('usageLimitTotal')}
            fullWidth
            helperText="The code stops working once this is reached."
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
          />

          <TextField
            label="Redemptions per user"
            type="number"
            value={values.usageLimitPerUser}
            onChange={handleChange('usageLimitPerUser')}
            fullWidth
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
          />

          <DatePicker label="Valid from" value={values.startDate} onChange={handleDateChange('startDate')} format="DD/MM/YYYY" slotProps={{ textField: { fullWidth: true } }} />

          <DatePicker label="Expires on" value={values.expiryDate} onChange={handleDateChange('expiryDate')} format="DD/MM/YYYY" slotProps={{ textField: { fullWidth: true } }} />
        </Box>

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update coupon' : 'Create coupon'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingCouponFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
