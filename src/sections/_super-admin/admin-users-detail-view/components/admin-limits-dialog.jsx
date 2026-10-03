import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

// ----------------------------------------------------------------------
// Decreases apply straight away; increases are sent to maker–checker, so
// the dialog says which of the two is about to happen.
// ----------------------------------------------------------------------

export function AdminLimitsDialog({ open, admin, onClose, onSave }) {
  const [refund, setRefund] = useState(0);
  const [payout, setPayout] = useState(0);

  useEffect(() => {
    if (!open) return;
    setRefund(admin?.approvalLimits?.refund ?? 0);
    setPayout(admin?.approvalLimits?.payout ?? 0);
  }, [open, admin]);

  const current = admin?.approvalLimits ?? { refund: 0, payout: 0 };
  const nextRefund = Number(refund) || 0;
  const nextPayout = Number(payout) || 0;

  const isRaise = nextRefund > current.refund || nextPayout > current.payout;
  const unchanged = nextRefund === current.refund && nextPayout === current.payout;
  const isInvalid = nextRefund < 0 || nextPayout < 0;

  const handleSave = () => {
    onSave({ refund: nextRefund, payout: nextPayout });
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle>Approval limits</DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField
            fullWidth
            type="number"
            label="Refund limit"
            value={refund}
            onChange={(event) => setRefund(event.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            helperText="Largest single refund this admin can approve. 0 = no authority."
          />

          <TextField
            fullWidth
            type="number"
            label="Payout limit"
            value={payout}
            onChange={(event) => setPayout(event.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            helperText="Largest single payout this admin can approve. 0 = no authority."
          />

          {isRaise && <Alert severity="warning">Raising a limit needs a second administrator’s approval before it takes effect.</Alert>}

          {!isRaise && !unchanged && <Alert severity="info">Lowering a limit takes effect immediately.</Alert>}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" disabled={unchanged || isInvalid} onClick={handleSave} sx={{ px: 3 }}>
          {isRaise ? 'Send for approval' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

AdminLimitsDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  admin: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
