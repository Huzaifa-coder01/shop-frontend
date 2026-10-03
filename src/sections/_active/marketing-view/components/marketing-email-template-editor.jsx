import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { CustomTabs } from 'src/components/custom-tabs';
import { useTabs } from 'src/hooks/use-tabs';

import { EMAIL_MERGE_TAGS, EMAIL_TEMPLATE_CATEGORY_OPTIONS, EMAIL_TEMPLATE_STATUS_OPTIONS } from '../marketing-config';

// ----------------------------------------------------------------------

const EMPTY_TEMPLATE = {
  name: '',
  category: 'Promotional',
  subject: '',
  preheader: '',
  body: '',
  status: 'Draft',
};

// Substitutes every merge tag with its sample value so the preview shows
// what a recipient actually gets rather than the raw placeholders.
function renderPreview(text) {
  return EMAIL_MERGE_TAGS.reduce((result, { tag, sample }) => result.split(tag).join(sample), text || '');
}

export function MarketingEmailTemplateEditor({ open, mode = 'add', initialValues, onClose, onSave, onExited }) {
  const [values, setValues] = useState(EMPTY_TEMPLATE);
  const [error, setError] = useState('');
  const tabs = useTabs('edit');

  // Tracks the caret so an inserted merge tag lands where the admin left
  // off rather than always at the end of the body.
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    setValues(initialValues || EMPTY_TEMPLATE);
    setError('');
    tabs.setValue('edit');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialValues, open]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleInsertTag = (tag) => () => {
    const input = bodyRef.current;
    const caret = input?.selectionStart ?? values.body.length;
    const nextBody = `${values.body.slice(0, caret)}${tag}${values.body.slice(caret)}`;

    setValues((prev) => ({ ...prev, body: nextBody }));

    // Restore focus just past the tag once React has written the new value.
    requestAnimationFrame(() => {
      if (!input) return;
      input.focus();
      input.setSelectionRange(caret + tag.length, caret + tag.length);
    });
  };

  const handleSubmit = () => {
    const payload = {
      ...values,
      name: values.name.trim(),
      subject: values.subject.trim(),
      preheader: values.preheader.trim(),
      body: values.body.trim(),
    };

    if (!payload.name) {
      setError('A template name is required.');
      return;
    }

    if (!payload.subject) {
      setError('A subject line is required.');
      return;
    }

    if (!payload.body) {
      setError('The email body cannot be empty.');
      return;
    }

    if (payload.status === 'Published' && !payload.body.includes('{{unsubscribe_url}}')) {
      setError('A published template must include the {{unsubscribe_url}} merge tag.');
      return;
    }

    const result = onSave(payload);

    if (!result?.ok) {
      setError(result?.error || 'Unable to save this template.');
      return;
    }

    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper" TransitionProps={{ onExited }} PaperProps={{ sx: { maxHeight: '92vh' } }}>
      <DialogTitle sx={{ pb: 1 }}>{mode === 'edit' ? 'Edit email template' : 'New email template'}</DialogTitle>

      <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 3 }}>
        <Tab value="edit" label="Edit" />
        <Tab value="preview" label="Preview" />
      </CustomTabs>

      <DialogContent sx={{ pt: 3 }}>
        {tabs.value === 'edit' && (
          <>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
              <TextField label="Template name" value={values.name} onChange={handleChange('name')} fullWidth />

              <TextField select label="Category" value={values.category} onChange={handleChange('category')} fullWidth>
                {EMAIL_TEMPLATE_CATEGORY_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField label="Subject line" value={values.subject} onChange={handleChange('subject')} fullWidth sx={{ gridColumn: { sm: '1 / -1' } }} />

              <TextField
                label="Preheader"
                value={values.preheader}
                onChange={handleChange('preheader')}
                fullWidth
                helperText="The preview line shown next to the subject in most inboxes."
                sx={{ gridColumn: { sm: '1 / -1' } }}
              />
            </Box>

            <Stack spacing={1} sx={{ mt: 2.5 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Insert a merge tag at the cursor:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {EMAIL_MERGE_TAGS.map((mergeTag) => (
                  <Chip key={mergeTag.tag} size="small" variant="soft" label={mergeTag.label} onClick={handleInsertTag(mergeTag.tag)} />
                ))}
              </Box>
            </Stack>

            <TextField label="Email body" value={values.body} onChange={handleChange('body')} fullWidth multiline rows={12} inputRef={bodyRef} sx={{ mt: 2 }} />

            <TextField select label="Status" value={values.status} onChange={handleChange('status')} fullWidth sx={{ mt: 2 }}>
              {EMAIL_TEMPLATE_STATUS_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </>
        )}

        {tabs.value === 'preview' && (
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Subject
            </Typography>
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
              {renderPreview(values.subject) || 'No subject line yet'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
              {renderPreview(values.preheader)}
            </Typography>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 1,
                bgcolor: 'background.neutral',
                typography: 'body2',
                whiteSpace: 'pre-wrap',
                minHeight: 240,
              }}
            >
              {renderPreview(values.body) || 'The email body will render here.'}
            </Box>

            <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', mt: 2 }}>
              Merge tags are shown with sample values. Each recipient sees their own.
            </Typography>
          </Paper>
        )}

        {!!error && <Stack sx={{ mt: 2, color: 'error.main', typography: 'body2' }}>{error}</Stack>}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button color="primary" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit}>
          {mode === 'edit' ? 'Save template' : 'Create template'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MarketingEmailTemplateEditor.propTypes = {
  open: PropTypes.bool.isRequired,
  mode: PropTypes.oneOf(['add', 'edit']),
  initialValues: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onExited: PropTypes.func,
};
