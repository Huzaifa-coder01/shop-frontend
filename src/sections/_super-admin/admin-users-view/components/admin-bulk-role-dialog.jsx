import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { DEPARTMENT_MAP } from '../admin-users-config';

// ----------------------------------------------------------------------

const MAX_VISIBLE_CHIPS = 8;

export function AdminBulkRoleDialog({ open, admins, roles, onClose, onAssign }) {
  const [roleId, setRoleId] = useState('');
  const [resetOverrides, setResetOverrides] = useState(true);

  useEffect(() => {
    if (open) {
      setRoleId('');
      setResetOverrides(true);
    }
  }, [open]);

  // The system Super Admin role is never handed out in bulk
  const assignableRoles = roles.filter((role) => !role.isSystem);

  const hiddenCount = Math.max(admins.length - MAX_VISIBLE_CHIPS, 0);

  const handleAssign = () => {
    onAssign({ roleId, resetOverrides });
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>
        Assign role to {admins.length} administrator{admins.length === 1 ? '' : 's'}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ pt: 1 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {admins.slice(0, MAX_VISIBLE_CHIPS).map((admin) => (
              <Chip key={admin.id} label={admin.name} size="small" variant="soft" />
            ))}

            {hiddenCount > 0 && <Chip label={`+${hiddenCount} more`} size="small" variant="soft" color="default" />}
          </Stack>

          <TextField select fullWidth label="Role" value={roleId} onChange={(event) => setRoleId(event.target.value)}>
            {assignableRoles.map((role) => (
              <MenuItem key={role.id} value={role.id}>
                {role.name} · {DEPARTMENT_MAP[role.department]?.label}
              </MenuItem>
            ))}
          </TextField>

          <FormControlLabel
            control={<Checkbox checked={resetOverrides} onChange={(event) => setResetOverrides(event.target.checked)} />}
            label={
              <Stack>
                <Typography variant="body2">Clear individual permission overrides</Typography>

                <Typography variant="caption" color="text.secondary">
                  Everyone ends up with exactly the role’s permissions
                </Typography>
              </Stack>
            }
          />

          <Typography variant="caption" color="text.secondary">
            Each admin also moves to the role’s department. Takes effect immediately and is recorded in the audit trail.
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleAssign} disabled={!roleId} sx={{ px: 3 }}>
          Assign Role
        </Button>
      </DialogActions>
    </Dialog>
  );
}

AdminBulkRoleDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  admins: PropTypes.array.isRequired,
  roles: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onAssign: PropTypes.func.isRequired,
};
