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

import { FEATURED_LISTING_TYPE_OPTIONS, FEATURED_SURFACE_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_SLOT = {
  slotName: '',
  surface: 'Home Featured',
  position: 1,
  listingType: 'Property',
  listingName: '',
  listingId: '',
  ownerName: '',
  startDate: null,
  endDate: null,
  slotPrice: 0,
};

const SELECTABLE_SURFACES = FEATURED_SURFACE_OPTIONS.filter((option) => option.value !== 'all');

export function MarketingFeaturedFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_SLOT);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_SLOT;

    setValues({
      ...source,
      startDate: source.startDate ? dayjs(source.startDate) : null,
      endDate: source.endDate ? dayjs(source.endDate) : null,
    });
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleDateChange = (field) => (value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  // A slot can exist unfilled — that is what "Available" means — so the
  // listing fields are only required once one of them is filled in.
  const hasListing = Boolean(values.listingName.trim() || values.listingId.trim() || values.ownerName.trim());

  const handleSubmit = () => {
    const payload = {
      ...values,
      slotName: values.slotName.trim(),
      listingName: values.listingName.trim(),
      listingId: values.listingId.trim(),
      ownerName: values.ownerName.trim(),
      position: Number(values.position),
      slotPrice: Number(values.slotPrice),
    };

    if (!payload.slotName) {
      setError('A slot name is required.');
      return;
    }

    if (!Number.isInteger(payload.position) || payload.position < 1) {
      setError('The position must be 1 or higher.');
      return;
    }

    if (payload.slotPrice < 0) {
      setError('The slot price cannot be negative.');
      return;
    }

    if (hasListing) {
      if (!payload.listingName || !payload.listingId || !payload.ownerName) {
        setError('To assign a listing, fill in its name, ID and owner.');
        return;
      }

      if (!values.startDate || !values.endDate) {
        setError('An assigned slot needs both a start and an end date.');
        return;
      }

      if (dayjs(values.endDate).isBefore(dayjs(values.startDate))) {
        setError('The end date cannot be before the start date.');
        return;
      }
    }

    const result = onSave({
      ...payload,
      startDate: hasListing ? dayjs(values.startDate).toISOString() : null,
      endDate: hasListing ? dayjs(values.endDate).toISOString() : null,
    });

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this slot.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit featured slot' : 'Create featured slot'}</DialogTitle>

      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Slot & placement
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField label="Slot name" value={values.slotName} onChange={handleChange('slotName')} fullWidth placeholder="Home Featured #1" />

          <TextField select label="Surface" value={values.surface} onChange={handleChange('surface')} fullWidth>
            {SELECTABLE_SURFACES.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Position"
            type="number"
            value={values.position}
            onChange={handleChange('position')}
            fullWidth
            helperText="Position 1 shows first on that surface."
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
          />

          <TextField
            label="Slot price"
            type="number"
            value={values.slotPrice}
            onChange={handleChange('slotPrice')}
            fullWidth
            helperText="What the owner pays for the placement period."
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              htmlInput: { min: 0, step: 1 },
            }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Assigned listing
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Leave these blank to keep the slot open for sale.
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Listing type" value={values.listingType} onChange={handleChange('listingType')} fullWidth>
            {FEATURED_LISTING_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Listing ID"
            value={values.listingId}
            onChange={handleChange('listingId')}
            fullWidth
            placeholder={values.listingType === 'Property' ? 'PRP-2214' : 'VEH-1180'}
          />

          <TextField label="Listing name" value={values.listingName} onChange={handleChange('listingName')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

          <TextField label="Owner" value={values.ownerName} onChange={handleChange('ownerName')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

          <DatePicker
            label="Runs from"
            value={values.startDate}
            onChange={handleDateChange('startDate')}
            format="DD/MM/YYYY"
            disabled={!hasListing}
            slotProps={{ textField: { fullWidth: true } }}
          />

          <DatePicker
            label="Runs until"
            value={values.endDate}
            onChange={handleDateChange('endDate')}
            format="DD/MM/YYYY"
            disabled={!hasListing}
            slotProps={{ textField: { fullWidth: true } }}
          />
        </Box>

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update slot' : 'Create slot'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingFeaturedFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
