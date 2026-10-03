import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

import { Iconify } from 'src/components/iconify';
import { varAlpha } from 'src/theme/styles';

// ----------------------------------------------------------------------
// CAR OWNER OPTIONS (DEFAULT)
// ----------------------------------------------------------------------

const OWNER_OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    description: 'Owner can list vehicles, manage drivers and receive payouts.',
    icon: 'solar:check-circle-bold',
    color: 'success',
  },
  {
    value: 'suspended',
    label: 'Suspended',
    description: 'Temporarily remove every vehicle and driver from the market.',
    icon: 'solar:pause-circle-bold',
    color: 'warning',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    description: 'Block the account permanently and end all fleet activity.',
    icon: 'solar:close-circle-bold',
    color: 'error',
  },
];

// ----------------------------------------------------------------------
// DRIVER OPTIONS
// ----------------------------------------------------------------------

export const DRIVER_STATUS_DIALOG_OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    description: 'Driver can go online and receive trip assignments.',
    icon: 'solar:check-circle-bold',
    color: 'success',
  },
  {
    value: 'suspended',
    label: 'Suspended',
    description: 'Driver is taken offline and receives no new assignments.',
    icon: 'solar:pause-circle-bold',
    color: 'warning',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    description: 'Reject the application and close the driver profile.',
    icon: 'solar:close-circle-bold',
    color: 'error',
  },
];

// ----------------------------------------------------------------------
// VEHICLE OPTIONS
// ----------------------------------------------------------------------

export const VEHICLE_STATUS_DIALOG_OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    description: 'Vehicle is bookable and visible to riders.',
    icon: 'solar:check-circle-bold',
    color: 'success',
  },
  {
    value: 'off_market',
    label: 'Off Market',
    description: 'Hide the vehicle from riders without ending the listing.',
    icon: 'solar:eye-closed-bold',
    color: 'default',
  },
  {
    value: 'suspended',
    label: 'Suspended',
    description: 'Suspend the vehicle for a compliance or safety breach.',
    icon: 'solar:close-circle-bold',
    color: 'error',
  },
];

// ----------------------------------------------------------------------

export function DriversStatusDialog({
  open,
  status,
  onClose,
  onSave,
  title = 'Update Owner / Driver Status',
  description = 'Choose the account status for this owner / driver.',
  options = OWNER_OPTIONS,
  showReason = false,
}) {
  const [value, setValue] = useState(status);

  const [reason, setReason] = useState('');

  useEffect(() => {
    if (open) {
      setValue(status);
      setReason('');
    }
  }, [open, status]);

  const handleSave = () => {
    onSave(value, reason);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pb: 0.7 }}>{title}</DialogTitle>

      <DialogContent>
        <DialogContentText
          sx={{
            mb: 2.5,
            fontSize: 14,
          }}
        >
          {description}
        </DialogContentText>

        <Stack spacing={1.5}>
          {options.map((option) => {
            const selected = value === option.value;

            return (
              <Stack
                key={option.value}
                direction="row"
                alignItems="center"
                spacing={1.5}
                onClick={() => setValue(option.value)}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  cursor: 'pointer',
                  border: (theme) => `solid 1.5px ${selected ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
                  bgcolor: (theme) => (selected ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08) : 'transparent'),
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    display: 'flex',
                    borderRadius: '50%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: option.color === 'default' ? 'text.secondary' : `${option.color}.dark`,
                    bgcolor: (theme) => (option.color === 'default' ? theme.vars.palette.background.neutral : varAlpha(theme.vars.palette[option.color].mainChannel, 0.16)),
                  }}
                >
                  <Iconify icon={option.icon} width={22} />
                </Box>

                <Box
                  sx={{
                    flexGrow: 1,
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      typography: 'subtitle2',
                    }}
                  >
                    {option.label}
                  </Box>

                  <Box
                    sx={{
                      typography: 'caption',
                      color: 'text.secondary',
                    }}
                  >
                    {option.description}
                  </Box>
                </Box>

                {selected && (
                  <Iconify
                    icon="solar:check-circle-bold"
                    width={20}
                    sx={{
                      color: 'primary.main',
                      flexShrink: 0,
                    }}
                  />
                )}
              </Stack>
            );
          })}
        </Stack>

        {showReason && (
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Reason (shown in the audit log)"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            sx={{
              mt: 2.5,
            }}
          />
        )}
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

DriversStatusDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  status: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  title: PropTypes.string,
  description: PropTypes.string,
  options: PropTypes.array,
  showReason: PropTypes.bool,
};
