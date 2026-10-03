import PropTypes from 'prop-types';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import { Iconify } from 'src/components/iconify';

import { PermissionMatrix } from '../../admin-users-view/components/permission-matrix';
import { MODULE_LABEL, PERMISSION_ACTIONS, TOTAL_PERMISSIONS, countPermissions } from '../../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------

const ACTION_LABEL = Object.fromEntries(PERMISSION_ACTIONS.map((action) => [action.value, action.label]));

const LEGEND = [
  { color: 'success.main', label: 'Granted on top of the role' },
  { color: 'error.main', label: 'Revoked from the role' },
];

// ----------------------------------------------------------------------

export function AdminPermissionsTab({ admin, role, permissions, canManage, blockedReason, onToggle, onClearOverride, onResetOverrides }) {
  const overrides = admin.overrides || {};
  const overrideKeys = Object.keys(overrides);
  const granted = countPermissions(permissions);

  return (
    <Card>
      <CardHeader
        title="Permissions"
        subheader={`${role?.name || 'No role'} · ${granted} of ${TOTAL_PERMISSIONS} granted${overrideKeys.length ? ` · ${overrideKeys.length} custom` : ''}`}
        action={
          canManage &&
          overrideKeys.length > 0 && (
            <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:restart-bold" width={16} />} onClick={onResetOverrides}>
              Reset to role defaults
            </Button>
          )
        }
      />

      <Stack spacing={2.5} sx={{ p: 3 }}>
        {blockedReason && <Alert severity="info">{blockedReason}</Alert>}

        {canManage && <Alert severity="success">Changes here apply the moment you tick a box — no save button, no waiting.</Alert>}

        {overrideKeys.length > 0 && (
          <Box>
            <Box sx={{ typography: 'subtitle2', mb: 1 }}>Custom permissions for this admin</Box>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {overrideKeys.map((key) => {
                const [module, action] = key.split('.');

                return (
                  <Chip
                    key={key}
                    size="small"
                    variant="soft"
                    color={overrides[key] ? 'success' : 'error'}
                    icon={<Iconify icon={overrides[key] ? 'solar:check-circle-bold' : 'solar:close-circle-bold'} width={16} />}
                    label={`${MODULE_LABEL[module] ?? module} › ${ACTION_LABEL[action] ?? action}`}
                    onDelete={canManage ? () => onClearOverride(key) : undefined}
                  />
                );
              })}
            </Stack>
          </Box>
        )}

        <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap sx={{ typography: 'caption', color: 'text.secondary' }}>
          {LEGEND.map((item) => (
            <Stack key={item.label} direction="row" spacing={0.75} alignItems="center">
              <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: item.color }} />
              <span>{item.label}</span>
            </Stack>
          ))}
        </Stack>

        <PermissionMatrix
          matrix={permissions}
          baseline={role?.permissions}
          onToggle={canManage ? onToggle : undefined}
          sx={{ maxHeight: 560, border: (theme) => `1px solid ${theme.vars.palette.divider}`, borderRadius: 1 }}
        />
      </Stack>
    </Card>
  );
}

AdminPermissionsTab.propTypes = {
  admin: PropTypes.object.isRequired,
  role: PropTypes.object,
  permissions: PropTypes.object,
  canManage: PropTypes.bool,
  blockedReason: PropTypes.string,
  onToggle: PropTypes.func.isRequired,
  onClearOverride: PropTypes.func.isRequired,
  onResetOverrides: PropTypes.func.isRequired,
};
