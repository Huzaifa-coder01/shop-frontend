import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { FEE_TYPES, TRANSACTION_TYPES } from '../fee-configuration-config';

// ----------------------------------------------------------------------

const EMPTY_FORM = {
  transactionType: '',
  feeType: 'percentage',
  value: 0,
  enabled: true,
};

export function FeeConfigurationFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    setValues(initialValues || EMPTY_FORM);
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    const value = field === 'enabled' ? event.target.checked : event.target.value;

    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      ...values,
      value: Number(values.value),
    };

    if (!payload.transactionType) {
      setError('Please select a transaction type.');
      return;
    }

    if (Number.isNaN(payload.value) || payload.value < 0) {
      setError('Fee value must be a positive number.');
      return;
    }

    const result = onSave(payload);

    if (!result?.ok) {
      setError(result?.error || 'Unable to save fee rule.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit fee rule' : 'Add fee rule'}</DialogTitle>

      <DialogContent>
        <Box
          sx={{
            mt: 1,
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          }}
        >
          <TextField
            select
            label="Transaction type"
            value={values.transactionType}
            onChange={handleChange('transactionType')}
            fullWidth
            sx={{ gridColumn: { sm: '1 / -1' } }}
            disabled={mode === 'edit'}
          >
            {TRANSACTION_TYPES.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField select label="Fee type" value={values.feeType} onChange={handleChange('feeType')} fullWidth>
            {FEE_TYPES.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Fee value"
            type="number"
            value={values.value}
            onChange={handleChange('value')}
            fullWidth
            slotProps={{
              input: {
                endAdornment: values.feeType === 'percentage' ? <InputAdornment position="end">%</InputAdornment> : undefined,
                startAdornment: values.feeType === 'flat' ? <InputAdornment position="start">$</InputAdornment> : undefined,
              },
              htmlInput: { min: 0, step: values.feeType === 'percentage' ? 0.1 : 0.01 },
            }}
          />
        </Box>

        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 3 }}>
          <Switch checked={values.enabled} onChange={handleChange('enabled')} />
          <Typography variant="body2">Charge this fee on matching transactions</Typography>
        </Stack>

        {!!error && <Box sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Box>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update fee rule' : 'Save fee rule'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
