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

import { Iconify } from 'src/components/iconify';
import { varAlpha } from 'src/theme/styles';

const OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    description: 'Owner can manage properties and receive payouts normally.',
    icon: 'solar:check-circle-bold',
    color: 'success',
  },
  {
    value: 'suspended',
    label: 'Suspended',
    description: 'Temporarily restrict the owner from managing properties.',
    icon: 'solar:pause-circle-bold',
    color: 'warning',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    description: 'Block the owner account and prevent property activity.',
    icon: 'solar:close-circle-bold',
    color: 'error',
  },
];

export function PropertyOwnerStatusDialog({ open, status, onClose, onSave }) {
  const [value, setValue] = useState(status);

  useEffect(() => {
    if (open) {
      setValue(status);
    }
  }, [open, status]);

  const handleSave = () => {
    onSave(value);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pb: 0.7 }}>Update Owner Status</DialogTitle>

      <DialogContent>
        <DialogContentText
          sx={{
            mb: 2.5,
            fontSize: 14,
          }}
        >
          Choose the account status for this property owner.
        </DialogContentText>

        <Stack spacing={1.5}>
          {OPTIONS.map((option) => {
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
                    color: `${option.color}.dark`,
                    bgcolor: (theme) => varAlpha(theme.vars.palette[option.color].mainChannel, 0.16),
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

PropertyOwnerStatusDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  status: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
