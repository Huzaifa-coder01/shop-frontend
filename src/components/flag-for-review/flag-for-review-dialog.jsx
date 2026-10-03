import PropTypes from 'prop-types';
import { z as zod } from 'zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { Field, Form } from 'src/components/hook-form';

import { FLAG_REVIEW_TYPE_OPTIONS } from './flag-for-review-config';

// ----------------------------------------------------------------------

export const FlagForReviewSchema = zod.object({
  flagType: zod.string().min(1, { message: 'Flag type is required!' }),
  reason: zod.string().min(10, { message: 'Give Compliance at least a short reason (10+ characters).' }),
});

const EMPTY_VALUES = { flagType: '', reason: '' };

// ----------------------------------------------------------------------
// Shared across every module's "Flag for Review" action (Funds, Virtual
// Cards, Transactions, ...) so every flag is captured with the same
// shape. Only collects intent (type + reason) — the backend resolves the
// flagged entity/user from the record ID the caller sends alongside this
// payload, so no entity details are captured here.
// ----------------------------------------------------------------------
export function FlagForReviewDialog({ open, onClose, onSubmit, recordLabel }) {
  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(FlagForReviewSchema),
    defaultValues: EMPTY_VALUES,
  });

  const { reset, handleSubmit } = methods;

  useEffect(() => {
    if (open) reset(EMPTY_VALUES);
  }, [open, reset]);

  const handleClose = () => {
    reset(EMPTY_VALUES);
    onClose();
  };

  const onFormSubmit = handleSubmit((data) => {
    onSubmit(data);
    handleClose();
  });

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={handleClose}>
      <Form methods={methods} onSubmit={onFormSubmit}>
        <DialogTitle sx={{ pb: 1 }}>Flag for Review</DialogTitle>

        <DialogContent>
          {recordLabel && (
            <Typography color="text.secondary" sx={{ mb: 2, fontSize: 13 }}>
              {recordLabel}
            </Typography>
          )}

          <Box rowGap={3} display="grid">
            <Field.Select name="flagType" label="Flag Type">
              {FLAG_REVIEW_TYPE_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.Text name="reason" label="Reason" multiline rows={3} placeholder="Why is this being flagged for Compliance review?" />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" color="warning" sx={{ px: 3 }}>
            Flag for Review
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}

FlagForReviewDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  recordLabel: PropTypes.string,
};
