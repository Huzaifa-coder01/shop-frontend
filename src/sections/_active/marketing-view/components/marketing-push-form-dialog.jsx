import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs from 'dayjs';

import { fNumber } from 'src/utils/format-number';

import { AUDIENCE_SEGMENT_OPTIONS, SEGMENT_REACH } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_CAMPAIGN = {
  name: '',
  title: '',
  message: '',
  segment: 'All Users',
  deepLink: '',
  scheduleType: 'Immediate',
  scheduledAt: null,
};

const TITLE_MAX = 65;
const MESSAGE_MAX = 178;

const SCHEDULE_TYPE_OPTIONS = [
  { value: 'Immediate', label: 'Send as soon as it is saved' },
  { value: 'Scheduled', label: 'Schedule for later' },
];

export function MarketingPushFormDialog({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_CAMPAIGN);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_CAMPAIGN;

    setValues({ ...source, scheduledAt: source.scheduledAt ? dayjs(source.scheduledAt) : null });
    setError('');
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const estimatedReach = SEGMENT_REACH[values.segment] || 0;

  const handleSubmit = (sendNow) => () => {
    const payload = {
      ...values,
      name: values.name.trim(),
      title: values.title.trim(),
      message: values.message.trim(),
      deepLink: values.deepLink.trim(),
    };

    if (!payload.name) {
      setError('A campaign name is required.');
      return;
    }

    if (!payload.title) {
      setError('A notification title is required.');
      return;
    }

    if (payload.title.length > TITLE_MAX) {
      setError(`The title must be ${TITLE_MAX} characters or fewer.`);
      return;
    }

    if (!payload.message) {
      setError('A notification message is required.');
      return;
    }

    if (payload.message.length > MESSAGE_MAX) {
      setError(`The message must be ${MESSAGE_MAX} characters or fewer.`);
      return;
    }

    if (payload.scheduleType === 'Scheduled') {
      if (!values.scheduledAt) {
        setError('Pick the date and time this campaign should go out.');
        return;
      }

      if (dayjs(values.scheduledAt).isBefore(dayjs())) {
        setError('The scheduled send time must be in the future.');
        return;
      }
    }

    const result = onSave(
      {
        ...payload,
        scheduledAt: payload.scheduleType === 'Scheduled' ? dayjs(values.scheduledAt).toISOString() : null,
        reach: estimatedReach,
      },
      sendNow
    );

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this campaign.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" TransitionProps={{ onExited }}>
      <DialogTitle>{mode === 'edit' ? 'Edit push campaign' : 'New push campaign'}</DialogTitle>

      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Message
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField
            label="Campaign name"
            value={values.name}
            onChange={handleChange('name')}
            fullWidth
            helperText="Internal only — recipients never see this."
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />

          <TextField
            label="Notification title"
            value={values.title}
            onChange={handleChange('title')}
            fullWidth
            helperText={`${values.title.length}/${TITLE_MAX} characters`}
            error={values.title.length > TITLE_MAX}
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />

          <TextField
            label="Message"
            value={values.message}
            onChange={handleChange('message')}
            fullWidth
            multiline
            rows={3}
            helperText={`${values.message.length}/${MESSAGE_MAX} characters`}
            error={values.message.length > MESSAGE_MAX}
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />

          <TextField
            label="Opens (deep link)"
            value={values.deepLink}
            onChange={handleChange('deepLink')}
            fullWidth
            placeholder="app://collections/summer-stays"
            helperText="Leave blank to open the app home screen."
            sx={{ gridColumn: { sm: '1 / -1' } }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Audience & timing
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField select label="Audience segment" value={values.segment} onChange={handleChange('segment')} fullWidth>
            {AUDIENCE_SEGMENT_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField select label="Send" value={values.scheduleType} onChange={handleChange('scheduleType')} fullWidth>
            {SCHEDULE_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          {values.scheduleType === 'Scheduled' && (
            <DateTimePicker
              label="Send at"
              value={values.scheduledAt}
              onChange={(value) => setValues((prev) => ({ ...prev, scheduledAt: value }))}
              format="DD/MM/YYYY HH:mm"
              slotProps={{ textField: { fullWidth: true } }}
              sx={{ gridColumn: { sm: '1 / -1' } }}
            />
          )}
        </Box>

        <Alert severity="info" sx={{ mt: 2.5 }}>
          This campaign will reach approximately <strong>{fNumber(estimatedReach)}</strong> devices in the {values.segment} segment.
        </Alert>

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="soft" onClick={handleSubmit(false)}>
          Save as draft
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit(true)}>
          {values.scheduleType === 'Scheduled' ? 'Schedule campaign' : 'Send now'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingPushFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
