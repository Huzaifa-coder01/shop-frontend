import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

// ----------------------------------------------------------------------

const TIMEZONE_OPTIONS = ['Asia/Karachi', 'Asia/Dubai', 'Asia/Riyadh', 'Asia/Qatar', 'Europe/Istanbul', 'Europe/London'];

const EMPTY_CITY = { name: '', countryId: '', region: '', timezone: 'Asia/Karachi', lat: '', lng: '' };

// ----------------------------------------------------------------------
// A new city always starts as Planned with an empty launch checklist —
// going live is a separate, deliberate action.
// ----------------------------------------------------------------------

export function CityQuickForm({ open, currentCity, countries, existingNames = [], onClose, onSave }) {
  const isEdit = Boolean(currentCity);

  const [values, setValues] = useState(EMPTY_CITY);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    setValues(
      currentCity
        ? {
            name: currentCity.name || '',
            countryId: currentCity.countryId || '',
            region: currentCity.region || '',
            timezone: currentCity.timezone || 'Asia/Karachi',
            lat: currentCity.coordinates?.lat ?? '',
            lng: currentCity.coordinates?.lng ?? '',
          }
        : EMPTY_CITY
    );
    setSubmitted(false);
  }, [open, currentCity]);

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const trimmedName = values.name.trim();
  const isDuplicate = existingNames.some((name) => name.toLowerCase() === trimmedName.toLowerCase());

  const nameError = submitted && (!trimmedName || isDuplicate);
  const countryError = submitted && !values.countryId;

  const country = countries.find((item) => item.id === values.countryId);

  const handleSave = () => {
    setSubmitted(true);
    if (!trimmedName || isDuplicate || !values.countryId) return;

    onSave(
      {
        name: trimmedName,
        countryId: values.countryId,
        region: values.region.trim(),
        timezone: values.timezone,
        coordinates: { lat: Number(values.lat) || 0, lng: Number(values.lng) || 0 },
      },
      { isEdit, currentCity }
    );
    onClose();
  };

  let nameHelper = null;
  if (nameError) nameHelper = isDuplicate ? 'A city with this name already exists' : 'City name is required';

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>{isEdit ? `Edit ${currentCity.name}` : 'Add City'}</DialogTitle>

      <DialogContent dividers>
        <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }} sx={{ pt: 1 }}>
          <TextField
            label="City Name"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            error={nameError}
            helperText={nameHelper}
            sx={{ gridColumn: { sm: 'span 2' } }}
          />

          <TextField
            select
            label="Country"
            value={values.countryId}
            onChange={(event) => setField('countryId', event.target.value)}
            error={countryError}
            helperText={countryError ? 'Country is required' : null}
          >
            {countries.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.name} ({item.code})
              </MenuItem>
            ))}
          </TextField>

          <TextField label="Region / Province" value={values.region} onChange={(event) => setField('region', event.target.value)} />

          <TextField select label="Timezone" value={values.timezone} onChange={(event) => setField('timezone', event.target.value)}>
            {TIMEZONE_OPTIONS.map((zone) => (
              <MenuItem key={zone} value={zone}>
                {zone}
              </MenuItem>
            ))}
          </TextField>

          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <TextField label="Latitude" type="number" value={values.lat} onChange={(event) => setField('lat', event.target.value)} />
            <TextField label="Longitude" type="number" value={values.lng} onChange={(event) => setField('lng', event.target.value)} />
          </Box>

          {!isEdit && (
            <Alert severity="info" sx={{ gridColumn: { sm: 'span 2' } }}>
              The city starts as <strong>Planned</strong> with a fresh launch checklist. Draw its zones and work the checklist before launching.
            </Alert>
          )}

          {!isEdit && country && country.status !== 'Live' && (
            <Alert severity="warning" sx={{ gridColumn: { sm: 'span 2' } }}>
              {country.name} is {country.status.toLowerCase()} — this city can’t go live until the country does.
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
          {isEdit ? 'Save' : 'Add City'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

CityQuickForm.propTypes = {
  open: PropTypes.bool.isRequired,
  currentCity: PropTypes.object,
  countries: PropTypes.array.isRequired,
  existingNames: PropTypes.arrayOf(PropTypes.string),
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
