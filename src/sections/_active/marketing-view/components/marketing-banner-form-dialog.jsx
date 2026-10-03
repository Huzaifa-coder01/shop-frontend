import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

import { AUDIENCE_SEGMENT_OPTIONS, BANNER_LINK_TYPE_OPTIONS, BANNER_PLACEMENT_OPTIONS, BANNER_STATUS_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_BANNER = {
  title: '',
  subtitle: '',
  imageUrl: '',
  placement: 'Home Hero Carousel',
  audience: 'All Users',
  linkType: 'Internal Screen',
  linkTarget: '',
  priority: 1,
  status: 'Scheduled',
  startDate: null,
  endDate: null,
};

// Placement options carry an "all" entry for the filter toolbar; the form
// must not offer it as a real placement.
const SELECTABLE_PLACEMENTS = BANNER_PLACEMENT_OPTIONS.filter((option) => option.value !== 'all');
const SELECTABLE_STATUSES = BANNER_STATUS_OPTIONS.filter((option) => option.value !== 'all');

const LINK_TARGET_LABEL = {
  'Internal Screen': 'In-app destination (app://...)',
  'External URL': 'External URL (https://...)',
  'Coupon Code': 'Coupon code to apply',
  'No Action': 'No destination',
};

export function MarketingBannerFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_BANNER);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_BANNER;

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

  const handleSubmit = () => {
    if (!values.title.trim()) {
      setError('Banner title is required.');
      return;
    }

    if (values.linkType !== 'No Action' && !values.linkTarget.trim()) {
      setError(`${LINK_TARGET_LABEL[values.linkType]} is required.`);
      return;
    }

    const priority = Number(values.priority);

    if (Number.isNaN(priority) || priority < 1) {
      setError('Priority must be 1 or higher.');
      return;
    }

    if (!values.startDate || !values.endDate) {
      setError('Both a start and an end date are required.');
      return;
    }

    if (dayjs(values.endDate).isBefore(dayjs(values.startDate))) {
      setError('The end date cannot be before the start date.');
      return;
    }

    const result = onSave({
      ...values,
      title: values.title.trim(),
      subtitle: values.subtitle.trim(),
      linkTarget: values.linkType === 'No Action' ? '' : values.linkTarget.trim(),
      priority,
      startDate: dayjs(values.startDate).toISOString(),
      endDate: dayjs(values.endDate).toISOString(),
    });

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this banner.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit banner' : 'Create banner'}</DialogTitle>

      <DialogContent>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          Banners render on the app home screens. Lower priority numbers appear first within the same placement.
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField label="Title" value={values.title} onChange={handleChange('title')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

          <TextField label="Subtitle" value={values.subtitle} onChange={handleChange('subtitle')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

          <TextField
            label="Image URL"
            value={values.imageUrl}
            onChange={handleChange('imageUrl')}
            fullWidth
            placeholder="https://cdn.newinsaf.pk/banners/summer.jpg"
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />

          <TextField select label="Placement" value={values.placement} onChange={handleChange('placement')} fullWidth>
            {SELECTABLE_PLACEMENTS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField select label="Audience" value={values.audience} onChange={handleChange('audience')} fullWidth>
            {AUDIENCE_SEGMENT_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField select label="Tap action" value={values.linkType} onChange={handleChange('linkType')} fullWidth>
            {BANNER_LINK_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label={LINK_TARGET_LABEL[values.linkType]}
            value={values.linkTarget}
            onChange={handleChange('linkTarget')}
            fullWidth
            disabled={values.linkType === 'No Action'}
          />

          <TextField label="Priority" type="number" value={values.priority} onChange={handleChange('priority')} fullWidth slotProps={{ htmlInput: { min: 1, step: 1 } }} />

          <TextField select label="Status" value={values.status} onChange={handleChange('status')} fullWidth>
            {SELECTABLE_STATUSES.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <DatePicker label="Live from" value={values.startDate} onChange={handleDateChange('startDate')} format="DD/MM/YYYY" slotProps={{ textField: { fullWidth: true } }} />

          <DatePicker label="Live until" value={values.endDate} onChange={handleDateChange('endDate')} format="DD/MM/YYYY" slotProps={{ textField: { fullWidth: true } }} />
        </Box>

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update banner' : 'Create banner'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingBannerFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
