import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { DEPARTMENTS, PERMISSION_ACTIONS, TOTAL_PERMISSIONS, countPermissions, setPermission } from '../admin-users-config';

import { PermissionMatrix } from './permission-matrix';

// ----------------------------------------------------------------------

const EMPTY_ROLE = { name: '', department: '', description: '', permissions: {} };

const ALL_ACTIONS = PERMISSION_ACTIONS.map((action) => action.value);

// ----------------------------------------------------------------------
// Role builder. `currentRole` with an `id` edits that role; without one
// (e.g. a duplicate or a template) it pre-fills a new role. System roles
// open read-only.
// ----------------------------------------------------------------------

export function AdminRoleDialog({ open, currentRole, templates = [], existingNames = [], onClose, onSave }) {
  const isEdit = Boolean(currentRole?.id);
  const readOnly = Boolean(currentRole?.isSystem);

  const [values, setValues] = useState(EMPTY_ROLE);
  const [templateId, setTemplateId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    setValues(
      currentRole
        ? {
            name: currentRole.name || '',
            department: currentRole.department || '',
            description: currentRole.description || '',
            permissions: currentRole.permissions || {},
          }
        : EMPTY_ROLE
    );
    setTemplateId('');
    setSubmitted(false);
  }, [open, currentRole]);

  const trimmedName = values.name.trim();
  const permissionCount = countPermissions(values.permissions);

  // `existingNames` excludes the role being edited
  const isDuplicateName = existingNames.some((name) => name.toLowerCase() === trimmedName.toLowerCase());

  const nameError = submitted && (!trimmedName || isDuplicateName);
  const departmentError = submitted && !values.department;
  const permissionsError = submitted && permissionCount === 0;

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const handleTemplateChange = (event) => {
    const template = templates.find((item) => item.id === event.target.value);

    setTemplateId(event.target.value);
    if (template) setField('permissions', template.permissions);
  };

  const handleToggle = (module, action, granted) => {
    setValues((prev) => ({ ...prev, permissions: setPermission(prev.permissions, module, action, granted) }));
  };

  const handleToggleRow = (module, granted) => {
    setValues((prev) => ({ ...prev, permissions: { ...prev.permissions, [module]: granted ? [...ALL_ACTIONS] : [] } }));
  };

  const handleSave = () => {
    setSubmitted(true);

    if (!trimmedName || isDuplicateName || !values.department || permissionCount === 0) return;

    onSave({ ...values, name: trimmedName, description: values.description.trim() }, { isEdit, currentRole });
    onClose();
  };

  let title = 'New Role';
  if (readOnly) title = currentRole.name;
  else if (isEdit) title = 'Edit Role';

  let nameHelperText = null;
  if (nameError) nameHelperText = isDuplicateName ? 'A role with this name already exists' : 'Role name is required';

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose} scroll="paper">
      <DialogTitle>{title}</DialogTitle>

      <DialogContent dividers sx={{ pt: 1 }}>
        <Stack spacing={3}>
          {readOnly && <Alert severity="info">System roles have every permission and can’t be edited.</Alert>}

          <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}>
            <TextField
              label="Role Name"
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
              error={nameError}
              helperText={nameHelperText}
              disabled={readOnly}
            />

            <TextField
              select
              label="Department"
              value={values.department}
              onChange={(event) => setField('department', event.target.value)}
              error={departmentError}
              helperText={departmentError ? 'Department is required' : null}
              disabled={readOnly}
            >
              {DEPARTMENTS.map((department) => (
                <MenuItem key={department.value} value={department.value}>
                  {department.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Description"
              value={values.description}
              onChange={(event) => setField('description', event.target.value)}
              multiline
              minRows={2}
              disabled={readOnly}
              sx={{ gridColumn: { sm: 'span 2' } }}
            />

            {!readOnly && (
              <TextField
                select
                label="Start from template"
                value={templateId}
                onChange={handleTemplateChange}
                helperText="Replaces the matrix below with the template’s permissions"
                sx={{ gridColumn: { sm: 'span 2' } }}
              >
                {templates.map((template) => (
                  <MenuItem key={template.id} value={template.id}>
                    {template.name} — {template.description}
                  </MenuItem>
                ))}
              </TextField>
            )}
          </Box>

          <Box>
            <Stack direction="row" alignItems="baseline" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="subtitle1">Permission matrix</Typography>

              <Typography variant="body2" color={permissionsError ? 'error.main' : 'text.secondary'}>
                {permissionsError ? 'Grant at least one permission' : `${permissionCount} of ${TOTAL_PERMISSIONS} granted`}
              </Typography>
            </Stack>

            <PermissionMatrix
              matrix={values.permissions}
              onToggle={readOnly ? undefined : handleToggle}
              onToggleRow={readOnly ? undefined : handleToggleRow}
              sx={{ maxHeight: 420, border: (theme) => `1px solid ${theme.vars.palette.divider}`, borderRadius: 1 }}
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          {readOnly ? 'Close' : 'Cancel'}
        </Button>

        {!readOnly && (
          <Button variant="contained" onClick={handleSave} sx={{ px: 3 }}>
            {isEdit ? 'Save Role' : 'Create Role'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

AdminRoleDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  currentRole: PropTypes.object,
  templates: PropTypes.array,
  existingNames: PropTypes.arrayOf(PropTypes.string),
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};
