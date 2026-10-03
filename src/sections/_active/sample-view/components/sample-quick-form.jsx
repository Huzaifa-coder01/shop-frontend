import { z as zod } from 'zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { useAddSampleMutation, useUpdateSampleMutation } from 'src/store/Reducer/sample-api';
import { SAMPLE_STATUS_OPTIONS } from '../sample-config';

// ----------------------------------------------------------------------

export const SampleQuickFormSchema = zod.object({
  name: zod.string().min(1, { message: 'Name is required!' }),
  balance: zod
    .number({ invalid_type_error: 'Balance must be a number!' })
    .min(0, { message: 'Balance cannot be negative!' }),
  status: zod.string(),
});

const EMPTY_VALUES = { name: '', balance: 0, status: 'active' };

// ----------------------------------------------------------------------
// Single modal for both creating and editing a sample. `currentSample`
// being null/undefined means "create" mode; passing a row means "edit".
// ----------------------------------------------------------------------
export function SampleQuickForm({ currentSample, open, onClose }) {
  const isEdit = Boolean(currentSample);

  const [addSample, { isLoading: isCreating }] = useAddSampleMutation();
  const [updateSample, { isLoading: isUpdating }] = useUpdateSampleMutation();
  const isSubmitting = isEdit ? isUpdating : isCreating;

  const defaultValues = useMemo(
    () =>
      currentSample
        ? {
          name: currentSample.name || '',
          balance: currentSample.balance || 0,
          status: currentSample.status || 'active',
        }
        : EMPTY_VALUES,
    [currentSample]
  );

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(SampleQuickFormSchema),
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

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (isEdit) {
        await updateSample({ id: currentSample._id, ...data }).unwrap();
        toast.success('Update success!');
      } else {
        await addSample(data).unwrap();
        toast.success('Create success!');
      }
      handleClose();
    } catch (error) {
      toast.error(error?.data?.message || `Failed to ${isEdit ? 'update' : 'create'} sample`);
      console.error(`${isEdit ? 'Update' : 'Create'} error:`, error);
    }
  });

  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={handleClose}
      PaperProps={{ sx: { maxWidth: 560 } }}
    >
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{isEdit ? 'Quick Update' : 'New Sample'}</DialogTitle>

        <DialogContent>
          <Box
            rowGap={3}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
            sx={{ pt: 1 }}
          >
            <Field.Text name="name" label="Name" />
            <Field.Text name="balance" label="Balance" type="number" />

            <Field.Select name="status" label="Status">
              {SAMPLE_STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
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

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {isEdit ? 'Update' : 'Create'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
