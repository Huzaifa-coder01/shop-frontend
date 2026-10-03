import { useEffect, useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';

import { getCities } from 'src/sections/_super-admin/cities-view/mocks/mock-cities';

import { CATEGORY_OPTIONS, COMMISSION_SCOPES, COMMISSION_TYPES } from '../commission-master-config';

// ----------------------------------------------------------------------

const EMPTY_FORM = {
  scopeType: '',
  targetId: '',
  targetLabel: '',
  commissionType: 'percentage',
  value: 0,
  minFee: 0,
  enabled: true,
  effectiveFrom: '',
  effectiveTo: '',
  note: '',
};

const toDateInput = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');

// ----------------------------------------------------------------------
// A rule needs a scope, a target for anything but global, and a date it
// takes effect — that date is what the change history records.
// ----------------------------------------------------------------------

export function CommissionRuleFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const cities = useMemo(() => getCities(), []);

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_FORM;

    setValues({
      ...EMPTY_FORM,
      ...source,
      effectiveFrom: toDateInput(source.effectiveFrom) || new Date().toISOString().slice(0, 10),
      effectiveTo: toDateInput(source.effectiveTo),
    });
    setError('');
  }, [initialValues, open]);

  const setField = (field) => (event) => {
    const value = field === 'enabled' ? event.target.checked : event.target.value;

    setValues((prev) => ({ ...prev, [field]: value, ...(field === 'scopeType' ? { targetId: '', targetLabel: '' } : {}) }));
  };

  const handleTargetChange = (event) => {
    const { value } = event.target;

    if (values.scopeType === 'category') {
      setValues((prev) => ({ ...prev, targetId: value, targetLabel: CATEGORY_OPTIONS.find((item) => item.value === value)?.label ?? value }));
      return;
    }

    setValues((prev) => ({ ...prev, targetId: value, targetLabel: cities.find((city) => city.id === value)?.name ?? value }));
  };

  const isGlobal = values.scopeType === 'global';
  const isOwner = values.scopeType === 'owner';

  const handleSubmit = () => {
    const payload = {
      ...values,
      value: Number(values.value),
      minFee: Number(values.minFee) || 0,
      targetId: isGlobal ? 'all' : values.targetId.trim(),
      targetLabel: isGlobal ? 'All bookings' : values.targetLabel.trim() || values.targetId.trim(),
      effectiveFrom: values.effectiveFrom ? new Date(values.effectiveFrom).toISOString() : null,
      effectiveTo: values.effectiveTo ? new Date(values.effectiveTo).toISOString() : null,
    };

    if (!payload.scopeType) {
      setError('Pick a commission scope.');
      return;
    }

    if (!isGlobal && !payload.targetId) {
      setError(`Pick which ${payload.scopeType} this rule applies to.`);
      return;
    }

    if (Number.isNaN(payload.value) || payload.value < 0) {
      setError('Commission value must be a positive number.');
      return;
    }

    if (payload.commissionType === 'percentage' && payload.value > 100) {
      setError('A percentage commission cannot exceed 100.');
      return;
    }

    if (!payload.effectiveFrom) {
      setError('Give the rule a date it takes effect.');
      return;
    }

    if (payload.effectiveTo && new Date(payload.effectiveTo) <= new Date(payload.effectiveFrom)) {
      setError('The end date must be after the start date.');
      return;
    }

    const result = onSave(payload);

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this commission rule.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit commission rule' : 'Add commission rule'}</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ mt: 1, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Scope" value={values.scopeType} onChange={setField('scopeType')} fullWidth disabled={mode === 'edit'}>
            {COMMISSION_SCOPES.map((scope) => (
              <MenuItem key={scope.value} value={scope.value}>
                {scope.label}
              </MenuItem>
            ))}
          </TextField>

          {isGlobal && <TextField label="Applies to" value="All Bookings" fullWidth disabled />}

          {values.scopeType === 'category' && (
            <TextField select label="Category" value={values.targetId} onChange={handleTargetChange} fullWidth>
              {CATEGORY_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          )}

          {values.scopeType === 'city' && (
            <TextField select label="City" value={values.targetId} onChange={handleTargetChange} fullWidth>
              {cities.map((city) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))}
            </TextField>
          )}

          {isOwner && (
            <>
              <TextField label="Owner Reference" value={values.targetId} onChange={setField('targetId')} fullWidth placeholder="OW-2210" />
              <TextField label="Owner Name" value={values.targetLabel} onChange={setField('targetLabel')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />
            </>
          )}

          <TextField select label="Commission Type" value={values.commissionType} onChange={setField('commissionType')} fullWidth>
            {COMMISSION_TYPES.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Commission Value"
            type="number"
            value={values.value}
            onChange={setField('value')}
            fullWidth
            InputProps={{
              endAdornment: values.commissionType === 'percentage' ? <InputAdornment position="end">%</InputAdornment> : undefined,
              startAdornment: values.commissionType === 'flat' ? <InputAdornment position="start">$</InputAdornment> : undefined,
            }}
          />

          <TextField
            label="Minimum Fee"
            type="number"
            value={values.minFee}
            onChange={setField('minFee')}
            fullWidth
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            helperText="Charged when the percentage lands below this"
          />

          <Box />

          <TextField label="Effective From" type="date" value={values.effectiveFrom} onChange={setField('effectiveFrom')} fullWidth InputLabelProps={{ shrink: true }} />

          <TextField
            label="Effective To (optional)"
            type="date"
            value={values.effectiveTo}
            onChange={setField('effectiveTo')}
            fullWidth
            InputLabelProps={{ shrink: true }}
            helperText="Leave empty to run indefinitely"
          />

          <TextField label="Note" value={values.note} onChange={setField('note')} fullWidth multiline minRows={2} sx={{ gridColumn: { sm: '1 / -1' } }} />

          <FormControlLabel
            control={<Switch checked={values.enabled} onChange={setField('enabled')} />}
            label="Apply this rule to matching bookings"
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />
        </Box>

        {!!error && (
          <Alert severity="error" sx={{ mt: 2.5 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit} sx={{ px: 3 }}>
          {mode === 'edit' ? 'Update Rule' : 'Save Rule'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
