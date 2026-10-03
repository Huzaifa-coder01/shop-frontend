import PropTypes from 'prop-types';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { fDisplayDate } from 'src/utils/format-time';

import { formatAdminDateTime, ROLE_COLOR, STATUS_COLOR } from '../admin-users-config';

function SectionCard({ title, children }) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

// ----------------------------------------------------------------------
// Modal is read-focused: only Edit is exposed here (which opens the quick
// form, where Status can also be changed to Suspend/Reactivate). No
// Reset Password or Remove actions live in this modal — those either
// don't exist in the UI yet or are handled elsewhere. Super Admin gets no
// action buttons at all — view-only everywhere.
// ----------------------------------------------------------------------

export function AdminUserDetailModal({ user, open, onClose, onEdit }) {
  if (!user) return null;

  const isSuperAdmin = user.role === 'Super Admin';

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{user.name}</Typography>
              <Label variant="soft" color={STATUS_COLOR[user.status] || 'default'}>
                {user.status}
              </Label>
              <Label variant="soft" color={ROLE_COLOR[user.role] || 'default'}>
                {user.role}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={0} flexWrap="wrap">
            <IconButton onClick={onEdit}>
              <Iconify icon="solar:pen-bold" />
            </IconButton>

            <IconButton onClick={onClose}>
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Stack>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Last Login
            </Typography>
            <Typography sx={{ fontSize: 15, fontWeight: 600 }}>{formatAdminDateTime(user.lastLogin)}</Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Created
            </Typography>
            <Typography sx={{ fontSize: 15, fontWeight: 600 }}>{fDisplayDate(user.createdAt)}</Typography>
          </Grid>
          <Grid xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              User ID
            </Typography>
            <Typography sx={{ fontSize: 15, fontWeight: 600 }}>{user.id}</Typography>
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0, pb: 1 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <SectionCard title="Module Permissions">
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {user.permissions.map((perm) => (
                <Chip key={perm} label={perm} size="small" variant="soft" />
              ))}
            </Stack>
          </SectionCard>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

AdminUserDetailModal.propTypes = {
  user: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
};
