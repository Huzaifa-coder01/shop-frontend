import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

import { varAlpha } from 'src/theme/styles';
import { fDisplayDate, fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { DEPARTMENT_MAP, STATUS_COLOR, STATUS_LABEL, getEffectiveStatus } from '../../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------

function Meta({ label, value }) {
  return (
    <Box>
      <Box sx={{ typography: 'caption', color: 'text.disabled' }}>{label}</Box>
      <Box sx={{ typography: 'subtitle2', mt: 0.25 }}>{value}</Box>
    </Box>
  );
}

Meta.propTypes = { label: PropTypes.string, value: PropTypes.node };

// ----------------------------------------------------------------------

export function AdminDetailHeader({ admin, role, isSelf, pendingDeactivation, onEdit, onToggleSuspend, onForceLogout, onDeactivate }) {
  const status = getEffectiveStatus(admin);
  const department = DEPARTMENT_MAP[admin.department];
  const statusColor = STATUS_COLOR[status] || 'default';
  const online = admin.sessions?.length > 0 && status === 'Active';
  const isSystem = Boolean(role?.isSystem);
  const isProtected = isSystem || isSelf;

  return (
    <Card
      sx={{
        p: 3,
        mb: 3,
        backgroundImage: (theme) =>
          `linear-gradient(135deg, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.12)} 0%, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.02)} 45%, ${theme.vars.palette.background.paper} 100%)`,
      }}
    >
      <Stack direction="row" flexWrap="wrap" alignItems="center" rowGap={2.5} columnGap={3}>
        <Badge
          overlap="circular"
          variant="dot"
          color="success"
          invisible={!online}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          sx={{ '& .MuiBadge-dot': { width: 14, height: 14, borderRadius: '50%', border: (theme) => `2px solid ${theme.vars.palette.background.paper}` } }}
        >
          <Avatar sx={{ width: 72, height: 72, fontSize: 28 }}>{admin.name?.charAt(0)}</Avatar>
        </Badge>

        <Stack spacing={1} sx={{ minWidth: 0, flex: '1 1 320px' }}>
          <Box sx={{ typography: 'h6' }}>
            {admin.name}
            {isSelf && (
              <Box component="span" sx={{ color: 'text.disabled', fontWeight: 'fontWeightRegular' }}>
                {' '}
                (you)
              </Box>
            )}
          </Box>

          <Stack direction="row" spacing={2.5} flexWrap="wrap" sx={{ color: 'text.secondary', typography: 'body2' }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Iconify icon="solar:letter-bold" width={16} />
              <span>{admin.email}</span>
            </Stack>

            <Stack direction="row" spacing={0.5} alignItems="center">
              <Iconify icon="solar:phone-bold" width={16} />
              <span>{admin.phone || 'N/A'}</span>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Label variant="soft" color={statusColor}>
              {STATUS_LABEL[status] || status}
            </Label>

            <Label variant="soft" color={department?.color || 'default'}>
              {department?.label}
            </Label>

            <Label variant="soft" color="default">
              {role?.name || '—'}
            </Label>

            <Label variant="soft" color={admin.twoFactor ? 'success' : 'warning'}>
              {admin.twoFactor ? '2FA on' : '2FA off'}
            </Label>

            {pendingDeactivation && (
              <Label variant="soft" color="warning">
                Deactivation awaiting approval
              </Label>
            )}
          </Stack>
        </Stack>

        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

        <Stack direction="row" spacing={4}>
          <Meta label="Administrator ID" value={admin.id} />
          <Meta label="Created" value={fDisplayDate(admin.createdAt)} />
          <Meta label="Last active" value={online ? 'Online now' : admin.lastActiveAt ? `${fToNow(admin.lastActiveAt)} ago` : 'Never'} />
        </Stack>
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 3 }}>
        {!isSystem && (
          <Button variant="contained" startIcon={<Iconify icon="solar:pen-bold" width={18} />} onClick={onEdit}>
            Edit
          </Button>
        )}

        {!isProtected && admin.status !== 'Inactive' && (
          <Button
            variant="outlined"
            color={admin.status === 'Suspended' ? 'success' : 'warning'}
            startIcon={<Iconify icon={admin.status === 'Suspended' ? 'solar:play-circle-bold' : 'solar:pause-circle-bold'} width={18} />}
            onClick={onToggleSuspend}
          >
            {admin.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
          </Button>
        )}

        {!isProtected && admin.sessions?.length > 0 && (
          <Button variant="outlined" color="error" startIcon={<Iconify icon="solar:logout-2-bold" width={18} />} onClick={onForceLogout}>
            Force logout ({admin.sessions.length})
          </Button>
        )}

        {!isProtected && admin.status !== 'Inactive' && (
          <Button variant="outlined" color="error" startIcon={<Iconify icon="solar:user-block-bold" width={18} />} disabled={pendingDeactivation} onClick={onDeactivate}>
            Request deactivation
          </Button>
        )}

        {isSystem && (
          <Box sx={{ typography: 'body2', color: 'text.secondary' }}>The Super Admin account is view-only — it can’t be edited, suspended or deactivated.</Box>
        )}
      </Stack>
    </Card>
  );
}

AdminDetailHeader.propTypes = {
  admin: PropTypes.object.isRequired,
  role: PropTypes.object,
  isSelf: PropTypes.bool,
  pendingDeactivation: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onToggleSuspend: PropTypes.func.isRequired,
  onForceLogout: PropTypes.func.isRequired,
  onDeactivate: PropTypes.func.isRequired,
};
