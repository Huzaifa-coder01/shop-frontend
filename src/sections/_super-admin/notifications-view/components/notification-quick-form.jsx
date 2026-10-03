import { z as zod } from 'zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';

import { Form, Field } from 'src/components/hook-form';

import { CATEGORY_OPTIONS, CHANNEL_OPTIONS, TEMPLATE_STATUS_OPTIONS } from '../notifications-config';

// ----------------------------------------------------------------------

export const NotificationQuickFormSchema = zod.object({
  name: zod.string().min(1, { message: 'Template name is required!' }),
  channel: zod.string().min(1, { message: 'Channel is required!' }),
  category: zod.string().min(1, { message: 'Category is required!' }),
  title: zod.string().min(1, { message: 'Title is required!' }),
  body: zod.string().min(1, { message: 'Body is required!' }),
  status: zod.string(),
});

const EMPTY_VALUES = {
  name: '',
  channel: 'Push',
  category: 'Transactional',
  title: '',
  body: '',
  status: 'Draft',
};

// ----------------------------------------------------------------------
// Single modal for both creating and editing a comms template.
// `currentTemplate` being null/undefined means "create" mode. No comms
// templates API exists yet, so `onSave` is called with the form data
// directly and the list view holds the (mock) data locally, rather than
// wiring an RTK mutation to an endpoint that doesn't exist.
// ----------------------------------------------------------------------
export function NotificationQuickForm({ currentTemplate, open, onClose, onSave }) {
  const isEdit = Boolean(currentTemplate);

  const defaultValues = useMemo(
    () =>
      currentTemplate
        ? {
            name: currentTemplate.name || '',
            channel: currentTemplate.channel || 'Push',
            category: currentTemplate.category || 'Transactional',
            title: currentTemplate.title || '',
            body: currentTemplate.body || '',
            status: currentTemplate.status || 'Draft',
          }
        : EMPTY_VALUES,
    [currentTemplate]
  );

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(NotificationQuickFormSchema),
    defaultValues,
  });

  const { reset, handleSubmit } = methods;

  // Re-sync the form every time the modal opens, since one instance is
  // reused across the create action and every row's edit action.
  useEffect(() => {
    if (open) reset(defaultValues);
  }, [open, defaultValues, reset]);

  const handleClose = () => {
    reset(defaultValues);
    onClose();
  };

  const onSubmit = handleSubmit((data) => {
    onSave(data, { isEdit, currentTemplate });
    handleClose();
  });

  return (
    <Dialog fullWidth maxWidth={false} open={open} onClose={handleClose} PaperProps={{ sx: { maxWidth: 560 } }}>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{isEdit ? 'Edit Template' : 'New Template'}</DialogTitle>

        <DialogContent>
          <Box rowGap={3} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }} sx={{ pt: 1 }}>
            <Field.Text name="name" label="Template Name" sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Select name="channel" label="Channel">
              {CHANNEL_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.Select name="category" label="Category">
              {CATEGORY_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.Text name="title" label="Notification Title" sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Text
              name="body"
              label="Body"
              multiline
              rows={4}
              helperText="Use {{placeholders}} for variables, e.g. {{userName}}, {{groupName}}, {{amount}}."
              sx={{ gridColumn: { sm: 'span 2' } }}
            />

            <Field.Select name="status" label="Status" sx={{ gridColumn: { sm: 'span 2' } }}>
              {TEMPLATE_STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" color="primary" sx={{ px: 3 }}>
            {isEdit ? 'Update' : 'Create'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
