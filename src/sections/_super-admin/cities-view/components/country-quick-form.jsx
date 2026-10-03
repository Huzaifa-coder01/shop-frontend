import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';

// ----------------------------------------------------------------------

const EMPTY_COUNTRY = { name: '', code: '', currency: '', defaultVatRate: 0, regulator: '', notes: '' };

export function CountryQuickForm({ open, currentCountry, existingCodes = [], onClose, onSave }) {
  const isEdit = Boolean(currentCountry);

  const [values, setValues] = useState(EMPTY_COUNTRY);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    setValues(
      currentCountry
        ? {
            name: currentCountry.name || '',
            code: currentCountry.code || '',
            currency: currentCountry.currency || '',
            defaultVatRate: currentCountry.defaultVatRate ?? 0,
            regulator: currentCountry.regulator || '',
            notes: currentCountry.notes || '',
          }
        : EMPTY_COUNTRY
    );
    setSubmitted(false);
  }, [open, currentCountry]);

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const trimmedName = values.name.trim();
  const code = values.code.trim().toUpperCase();

  const isDuplicate = existingCodes.includes(code);
  const nameError = submitted && !trimmedName;
  const codeError = submitted && (code.length !== 2 || isDuplicate);

  const handleSave = () => {
    setSubmitted(true);
    if (!trimmedName || code.length !== 2 || isDuplicate) return;

    onSave(
      {
        name: trimmedName,
        code,
        currency: values.currency.trim().toUpperCase(),
        defaultVatRate: Number(values.defaultVatRate) || 0,
        regulator: values.regulator.trim(),
        notes: values.notes.trim(),
      },
      { isEdit, currentCountry }
    );
    onClose();
  };

  let codeHelper = 'Two-letter ISO Code, e.g. PK';
  if (codeError) codeHelper = isDuplicate ? 'This country is already on the platform' : 'Enter a two-letter ISO Code';

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>{isEdit ? `Edit ${currentCountry.name}` : 'Add Country'}</DialogTitle>

      <DialogContent dividers>
        <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }} sx={{ pt: 1 }}>
          <TextField
            label="Country name"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            error={nameError}
            helperText={nameError ? 'Country name is required' : null}
            sx={{ gridColumn: { sm: 'span 2' } }}
          />

          <TextField
            label="ISO Code"
            value={values.code}
            onChange={(event) => setField('code', event.target.value)}
            error={codeError}
            helperText={codeHelper}
            disabled={isEdit}
            inputProps={{ maxLength: 2 }}
          />

          <TextField label="Currency" value={values.currency} onChange={(event) => setField('currency', event.target.value)} inputProps={{ maxLength: 3 }} />

          <TextField
            label="Default VAT"
            type="number"
            value={values.defaultVatRate}
            onChange={(event) => setField('defaultVatRate', event.target.value)}
            InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
            helperText="New cities start from this rate"
          />

          <TextField label="Regulator" value={values.regulator} onChange={(event) => setField('regulator', event.target.value)} />

          <TextField label="Notes" value={values.notes} onChange={(event) => setField('notes', event.target.value)} multiline minRows={2} sx={{ gridColumn: { sm: 'span 2' } }} />

          {!isEdit && (
            <Alert severity="info" sx={{ gridColumn: { sm: 'span 2' } }}>
              The country starts as <strong>Planned</strong>. Pausing a country later pauses every city inside it.
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
          {isEdit ? 'Save' : 'Add Country'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

CountryQuickForm.propTypes = {
  open: PropTypes.bool.isRequired,
  currentCountry: PropTypes.object,
  existingCodes: PropTypes.arrayOf(PropTypes.string),
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
