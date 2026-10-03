import { useState, useCallback } from 'react';

import LoadingButton from '@mui/lab/LoadingButton';

import { toast } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';

// ----------------------------------------------------------------------
// const { confirm, dialog } = useConfirm();
// confirm({ title, content, confirmLabel, color, successMessage, onConfirm: async () => {...} })
// Render {dialog} once in the view.
// ----------------------------------------------------------------------

export function useConfirm() {
  const [request, setRequest] = useState(null);
  const [busy, setBusy] = useState(false);

  const confirm = useCallback((options) => setRequest(options), []);
  const close = () => !busy && setRequest(null);

  const handleConfirm = async () => {
    setBusy(true);
    try {
      const result = await request.onConfirm();
      // RTK Query mutations resolve with { error } instead of throwing
      if (result?.error) throw new Error(result.error.message);
      if (request.successMessage) toast.success(request.successMessage);
      setRequest(null);
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setBusy(false);
    }
  };

  const dialog = (
    <ConfirmDialog
      open={!!request}
      onClose={close}
      title={request?.title}
      content={request?.content}
      action={
        <LoadingButton variant="contained" color={request?.color ?? 'error'} loading={busy} onClick={handleConfirm}>
          {request?.confirmLabel ?? 'Delete'}
        </LoadingButton>
      }
    />
  );

  return { confirm, dialog };
}
