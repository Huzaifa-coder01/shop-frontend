import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

const EMPTY_FORM = {
  name: '',
  code: '',
  symbol: '',
  enabled: true,
  isDefault: false,
};

export function CurrencyFormDialog({ open, mode = 'add', initialValues, lockDefaultToggle = false, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    setValues(initialValues || EMPTY_FORM);
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    const value = field === 'enabled' || field === 'isDefault' ? event.target.checked : event.target.value;

    if (field === 'isDefault' && lockDefaultToggle) {
      return;
    }

    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      ...values,
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      symbol: values.symbol.trim(),
    };

    if (!payload.name || !payload.code || !payload.symbol) {
      setError('Currency name, code, and symbol are required.');
      return;
    }

    const result = onSave(payload);

    if (!result?.ok) {
      setError(result?.error || 'Unable to save currency.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit currency' : 'Add currency'}</DialogTitle>

      <DialogContent>
        <Box
          sx={{
            mt: 1,
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          }}
        >
          <TextField label="Currency name" value={values.name} onChange={handleChange('name')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />
          <TextField label="Currency code" placeholder="USD" value={values.code} onChange={handleChange('code')} fullWidth />
          <TextField label="Symbol" placeholder="$" value={values.symbol} onChange={handleChange('symbol')} fullWidth />
        </Box>

        <Stack spacing={1.5} sx={{ mt: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Switch checked={values.enabled} onChange={handleChange('enabled')} />
            <Typography variant="body2">Enable this currency for groups and transactions</Typography>
          </Stack>

          <Stack spacing={0.75}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Switch checked={values.isDefault} disabled={lockDefaultToggle} onChange={handleChange('isDefault')} />
              <Typography variant="body2">Set this currency as default</Typography>
            </Stack>

            {lockDefaultToggle && (
              <Typography variant="caption" sx={{ color: 'text.secondary', ml: 6 }}>
                This currency is currently default and cannot be unset directly. Promote another currency to default first.
              </Typography>
            )}
          </Stack>
        </Stack>

        {!!error && <Box sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Box>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update currency' : 'Save currency'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
