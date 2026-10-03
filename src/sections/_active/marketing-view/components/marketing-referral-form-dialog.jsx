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

import { REFERRAL_AUDIENCE_OPTIONS, REFERRAL_REWARD_TYPE_OPTIONS, REFERRAL_STATUS_OPTIONS, REFERRAL_TRIGGER_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_PROGRAMME = {
  name: '',
  description: '',
  audience: 'Customers',
  referrerRewardType: 'Wallet Credit',
  referrerRewardValue: 20,
  refereeRewardType: 'Wallet Credit',
  refereeRewardValue: 20,
  trigger: 'On First Booking',
  minBookingValue: 0,
  maxReferralsPerUser: 10,
  rewardExpiryDays: 90,
  status: 'Draft',
};

const SELECTABLE_STATUSES = REFERRAL_STATUS_OPTIONS.filter((option) => option.value !== 'all');

// A percentage reward is bounded by 100; the credit and coupon types are
// currency amounts and only need to be positive.
function rewardAdornment(rewardType) {
  return rewardType === 'Percentage Discount'
    ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
    : { startAdornment: <InputAdornment position="start">$</InputAdornment> };
}

export function MarketingReferralFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_PROGRAMME);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    setValues(initialValues || EMPTY_PROGRAMME);
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = () => {
    const payload = {
      ...values,
      name: values.name.trim(),
      description: values.description.trim(),
      referrerRewardValue: Number(values.referrerRewardValue),
      refereeRewardValue: Number(values.refereeRewardValue),
      minBookingValue: Number(values.minBookingValue),
      maxReferralsPerUser: Number(values.maxReferralsPerUser),
      rewardExpiryDays: Number(values.rewardExpiryDays),
    };

    if (!payload.name) {
      setError('A programme name is required.');
      return;
    }

    if (!payload.description) {
      setError('A short description is required.');
      return;
    }

    if (payload.referrerRewardValue <= 0 || payload.refereeRewardValue <= 0) {
      setError('Both reward values must be greater than zero.');
      return;
    }

    if (payload.referrerRewardType === 'Percentage Discount' && payload.referrerRewardValue > 100) {
      setError('The referrer percentage reward cannot exceed 100%.');
      return;
    }

    if (payload.refereeRewardType === 'Percentage Discount' && payload.refereeRewardValue > 100) {
      setError('The referee percentage reward cannot exceed 100%.');
      return;
    }

    if (payload.minBookingValue < 0) {
      setError('The qualifying booking value cannot be negative.');
      return;
    }

    if (!Number.isInteger(payload.maxReferralsPerUser) || payload.maxReferralsPerUser < 1) {
      setError('The referral cap per user must be at least 1.');
      return;
    }

    if (!Number.isInteger(payload.rewardExpiryDays) || payload.rewardExpiryDays < 1) {
      setError('The reward expiry must be at least 1 day.');
      return;
    }

    const result = onSave(payload);

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this programme.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit referral programme' : 'Create referral programme'}</DialogTitle>

      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Programme
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField label="Programme name" value={values.name} onChange={handleChange('name')} fullWidth />

          <TextField select label="Audience" value={values.audience} onChange={handleChange('audience')} fullWidth>
            {REFERRAL_AUDIENCE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField label="Description" value={values.description} onChange={handleChange('description')} fullWidth multiline rows={2} sx={{ gridColumn: { sm: '1 / -1' } }} />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Rewards
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Referrer reward type" value={values.referrerRewardType} onChange={handleChange('referrerRewardType')} fullWidth>
            {REFERRAL_REWARD_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Referrer reward value"
            type="number"
            value={values.referrerRewardValue}
            onChange={handleChange('referrerRewardValue')}
            fullWidth
            slotProps={{ input: rewardAdornment(values.referrerRewardType), htmlInput: { min: 0, step: 1 } }}
          />

          <TextField select label="Referee reward type" value={values.refereeRewardType} onChange={handleChange('refereeRewardType')} fullWidth>
            {REFERRAL_REWARD_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Referee reward value"
            type="number"
            value={values.refereeRewardValue}
            onChange={handleChange('refereeRewardValue')}
            fullWidth
            slotProps={{ input: rewardAdornment(values.refereeRewardType), htmlInput: { min: 0, step: 1 } }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Qualifying rules
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Reward is paid" value={values.trigger} onChange={handleChange('trigger')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }}>
            {REFERRAL_TRIGGER_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Minimum qualifying booking"
            type="number"
            value={values.minBookingValue}
            onChange={handleChange('minBookingValue')}
            fullWidth
            helperText="Set 0 for no minimum."
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              htmlInput: { min: 0, step: 1 },
            }}
          />

          <TextField
            label="Referral cap per user"
            type="number"
            value={values.maxReferralsPerUser}
            onChange={handleChange('maxReferralsPerUser')}
            fullWidth
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
          />

          <TextField
            label="Reward expires after"
            type="number"
            value={values.rewardExpiryDays}
            onChange={handleChange('rewardExpiryDays')}
            fullWidth
            slotProps={{
              input: { endAdornment: <InputAdornment position="end">days</InputAdornment> },
              htmlInput: { min: 1, step: 1 },
            }}
          />

          <TextField select label="Status" value={values.status} onChange={handleChange('status')} fullWidth>
            {SELECTABLE_STATUSES.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update programme' : 'Create programme'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingReferralFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
