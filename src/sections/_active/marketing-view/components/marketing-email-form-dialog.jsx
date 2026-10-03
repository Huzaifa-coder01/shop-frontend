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
  subject: '',
  templateId: '',
  segment: 'All Users',
  scheduleType: 'Scheduled',
  scheduledAt: null,
};

const SCHEDULE_TYPE_OPTIONS = [
  { value: 'Immediate', label: 'Send as soon as it is saved' },
  { value: 'Scheduled', label: 'Schedule for later' },
];

export function MarketingEmailFormDialog({ open, mode = 'add', initialValues, templates, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_CAMPAIGN);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const source = initialValues || EMPTY_CAMPAIGN;

    setValues({ ...source, scheduledAt: source.scheduledAt ? dayjs(source.scheduledAt) : null });
    setError('');
  }, [initialValues, open]);

  // Only a published template can back a live send; drafts and archived
  // ones stay out of the picker.
  const selectableTemplates = templates.filter((template) => template.status === 'Published' || template.id === initialValues?.templateId);

  const handleChange = (field) => (event) => {
    const { value } = event.target;

    // Picking a template pre-fills the subject line from it, which is what
    // the campaign sends unless the admin overrides it here.
    if (field === 'templateId') {
      const template = templates.find((item) => item.id === value);
      setValues((prev) => ({ ...prev, templateId: value, subject: template?.subject || prev.subject }));
      return;
    }

    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const estimatedReach = SEGMENT_REACH[values.segment] || 0;

  const handleSubmit = (sendNow) => () => {
    const payload = {
      ...values,
      name: values.name.trim(),
      subject: values.subject.trim(),
    };

    if (!payload.name) {
      setError('A campaign name is required.');
      return;
    }

    if (!payload.templateId) {
      setError('Pick the template this campaign sends.');
      return;
    }

    if (!payload.subject) {
      setError('A subject line is required.');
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

    const template = templates.find((item) => item.id === payload.templateId);

    const result = onSave(
      {
        ...payload,
        templateName: template?.name || '',
        scheduledAt: payload.scheduleType === 'Scheduled' ? dayjs(values.scheduledAt).toISOString() : null,
        recipients: estimatedReach,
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
      <DialogTitle>{mode === 'edit' ? 'Edit email campaign' : 'New email campaign'}</DialogTitle>

      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          Campaign
        </Typography>

        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
          <TextField label="Campaign name" value={values.name} onChange={handleChange('name')} fullWidth />

          <TextField
            select
            label="Template"
            value={values.templateId}
            onChange={handleChange('templateId')}
            fullWidth
            helperText={selectableTemplates.length ? 'Only published templates can be sent.' : 'Publish a template first.'}
          >
            {selectableTemplates.map((template) => (
              <MenuItem key={template.id} value={template.id}>
                {template.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Subject line"
            value={values.subject}
            onChange={handleChange('subject')}
            fullWidth
            helperText="Pre-filled from the template. Merge tags are allowed."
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
          This campaign will go to approximately <strong>{fNumber(estimatedReach)}</strong> recipients in the {values.segment} segment.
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

MarketingEmailFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  templates: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
