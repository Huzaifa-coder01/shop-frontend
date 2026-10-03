import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';
import { varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { DEPARTMENT_MAP, TOTAL_PERMISSIONS, countPermissions } from '../admin-users-config';

import { AdminRoleDialog } from './admin-role-dialog';

// ----------------------------------------------------------------------

const GRID_SX = {
  p: 3,
  pt: 0,
  gap: 2,
  display: 'grid',
  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
};

const TILE_SX = {
  p: 2.5,
  gap: 1.5,
  display: 'flex',
  borderRadius: 1.5,
  flexDirection: 'column',
  border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
};

// ----------------------------------------------------------------------

export function AdminRolesTab({ roles, admins, templates, onSaveRole }) {
  const dialog = useBoolean();
  const [dialogRole, setDialogRole] = useState(null);

  const adminCounts = useMemo(() => {
    const counts = {};
    admins.forEach((admin) => {
      counts[admin.roleId] = (counts[admin.roleId] || 0) + 1;
    });
    return counts;
  }, [admins]);

  const existingNames = useMemo(() => roles.filter((role) => role.id !== dialogRole?.id).map((role) => role.name), [roles, dialogRole]);

  const openDialog = (role) => {
    setDialogRole(role);
    dialog.onTrue();
  };

  const handleDuplicate = (role) => openDialog({ name: `${role.name} (copy)`, department: role.department, description: role.description, permissions: role.permissions });

  const handleFromTemplate = (template) => openDialog({ name: '', department: '', description: template.description, permissions: template.permissions });

  return (
    <Stack spacing={3}>
      <Card>
        <CardHeader
          title="Roles"
          subheader="Custom roles built on a module-level permission matrix"
          action={
            <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={() => openDialog(null)}>
              New Role
            </Button>
          }
          sx={{ mb: 3 }}
        />

        <Box sx={GRID_SX}>
          {roles.map((role) => {
            const department = DEPARTMENT_MAP[role.department];
            const permissionCount = countPermissions(role.permissions);
            const adminCount = adminCounts[role.id] || 0;

            return (
              <Box key={role.id} sx={TILE_SX}>
                <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
                  <Typography variant="subtitle1">{role.name}</Typography>

                  <Label variant="soft" color={department?.color || 'default'}>
                    {department?.label || role.department}
                  </Label>

                  {role.isSystem && (
                    <Label variant="soft" color="info">
                      System
                    </Label>
                  )}
                </Stack>

                <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                  {role.description}
                </Typography>

                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.75 }}>
                    <span>
                      {adminCount} admin{adminCount === 1 ? '' : 's'}
                    </span>

                    <span>
                      {permissionCount}/{TOTAL_PERMISSIONS} permissions
                    </span>
                  </Stack>

                  <LinearProgress
                    variant="determinate"
                    value={(permissionCount / TOTAL_PERMISSIONS) * 100}
                    color={department?.color === 'secondary' ? 'secondary' : department?.color || 'primary'}
                    sx={{ height: 6, borderRadius: 1 }}
                  />
                </Box>

                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Iconify icon={role.isSystem ? 'solar:eye-bold' : 'solar:pen-bold'} width={16} />}
                    onClick={() => openDialog(role)}
                  >
                    {role.isSystem ? 'View' : 'Edit'}
                  </Button>

                  {!role.isSystem && (
                    <Button size="small" color="inherit" startIcon={<Iconify icon="solar:copy-bold" width={16} />} onClick={() => handleDuplicate(role)}>
                      Duplicate
                    </Button>
                  )}
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Card>

      <Card>
        <CardHeader title="Permission Templates" subheader="Reusable permission sets — start a new role from one" sx={{ mb: 3 }} />

        <Box sx={GRID_SX}>
          {templates.map((template) => (
            <Box key={template.id} sx={TILE_SX}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    display: 'flex',
                    borderRadius: '50%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // Solid `lighter`, not an alpha tint — the tint goes dark
                    // in dark mode and swallows a near-black icon.
                    color: 'primary.main',
                    bgcolor: 'primary.lighter',
                  }}
                >
                  <Iconify icon={template.icon} width={22} />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2">{template.name}</Typography>

                  <Typography variant="caption" color="text.secondary">
                    {countPermissions(template.permissions)} permissions
                  </Typography>
                </Box>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                {template.description}
              </Typography>

              <Button
                size="small"
                variant="soft"
                startIcon={<Iconify icon="mingcute:add-line" width={16} />}
                onClick={() => handleFromTemplate(template)}
                sx={{ alignSelf: 'flex-start' }}
              >
                Create role from template
              </Button>
            </Box>
          ))}
        </Box>
      </Card>

      <AdminRoleDialog open={dialog.value} currentRole={dialogRole} templates={templates} existingNames={existingNames} onClose={dialog.onFalse} onSave={onSaveRole} />
    </Stack>
  );
}

AdminRolesTab.propTypes = {
  roles: PropTypes.array.isRequired,
  admins: PropTypes.array.isRequired,
  templates: PropTypes.array.isRequired,
  onSaveRole: PropTypes.func.isRequired,
};
