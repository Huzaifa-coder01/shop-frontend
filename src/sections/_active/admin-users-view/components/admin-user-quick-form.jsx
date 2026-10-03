import { z as zod } from 'zod';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

import { MODULE_PERMISSION_OPTIONS, ROLE_OPTIONS, STATUS_OPTIONS } from '../admin-users-config';

// ----------------------------------------------------------------------

function generatePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

// Super Admin is never selectable here — only one can exist, it's seeded/
// fixed, and this form is never opened for a Super Admin row in the first
// place (Edit is hidden for them everywhere).
const SELECTABLE_ROLE_OPTIONS = ROLE_OPTIONS.filter((option) => option.value !== 'all' && option.value !== 'Super Admin');

// Cap the open permissions menu so it doesn't grow past the viewport —
// scrolls internally once it exceeds ~7 rows.
const PERMISSIONS_MENU_PROPS = {
  PaperProps: { sx: { maxHeight: 320 } },
};

export const AdminUserQuickFormSchema = zod
  .object({
    name: zod.string().min(1, { message: 'Name is required!' }),
    email: zod.string().min(1, { message: 'Email is required!' }).email({ message: 'Must be a valid email!' }),
    role: zod.string().min(1, { message: 'Role is required!' }),
    status: zod.string(),
    permissions: zod.array(zod.string()).min(1, { message: 'Select at least one module!' }),
    password: zod.string().optional(),
    isEdit: zod.boolean(),
  })
  .refine((data) => data.isEdit || (data.password && data.password.length >= 8), {
    message: 'Temporary password must be at least 8 characters!',
    path: ['password'],
  });

const EMPTY_VALUES = {
  name: '',
  email: '',
  role: '',
  status: 'Active',
  permissions: [],
  password: '',
};

// ----------------------------------------------------------------------
// Single modal for both creating and editing an admin user. `currentUser`
// being null/undefined means "create" mode. There is no invite-by-email
// flow yet, so on create the temp password is set here directly and must
// be shared with the admin out of band. No admin-users-api exists yet, so
// `onSave` is called with the form data directly, same as Notifications.
// ----------------------------------------------------------------------
export function AdminUserQuickForm({ currentUser, open, onClose, onSave }) {
  const isEdit = Boolean(currentUser);
  const [showPassword, setShowPassword] = useState(false);

  const defaultValues = useMemo(
    () =>
      currentUser
        ? {
            name: currentUser.name || '',
            email: currentUser.email || '',
            role: currentUser.role || '',
            status: currentUser.status || 'Active',
            permissions: currentUser.permissions || [],
            password: '',
            isEdit: true,
          }
        : { ...EMPTY_VALUES, isEdit: false },
    [currentUser]
  );

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(AdminUserQuickFormSchema),
    defaultValues,
  });

  const { reset, setValue, handleSubmit } = methods;

  useEffect(() => {
    if (open) reset(defaultValues);
  }, [open, defaultValues, reset]);

  const handleClose = () => {
    reset(defaultValues);
    setShowPassword(false);
    onClose();
  };

  const handleGeneratePassword = () => {
    setValue('password', generatePassword(), { shouldValidate: true });
    setShowPassword(true);
  };

  const onSubmit = handleSubmit(({ isEdit: _isEdit, password, ...data }) => {
    const payload = isEdit ? data : { ...data, tempPassword: password };
    onSave(payload, { isEdit, currentUser });
    handleClose();
  });

  const PERMISSIONS_SLOT_PROPS = {
    select: {
      MenuProps: {
        PaperProps: { sx: { maxHeight: 280 } },
      },
    },
  };

  return (
    <Dialog fullWidth maxWidth={false} open={open} onClose={handleClose} PaperProps={{ sx: { maxWidth: 560 } }}>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{isEdit ? 'Edit Admin User' : 'New Admin User'}</DialogTitle>

        <DialogContent>
          <Box rowGap={3} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }} sx={{ pt: 1 }}>
            <Field.Text name="name" label="Full Name" sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Text name="email" label="Email" disabled={isEdit} helperText={isEdit ? 'Email cannot be changed' : undefined} sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Select name="role" label="Role">
              {SELECTABLE_ROLE_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.Select name="status" label="Status">
              {STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.MultiSelect
              checkbox
              name="permissions"
              label="Module Permissions"
              options={MODULE_PERMISSION_OPTIONS}
              helperText="Which sidebar modules can this admin access?"
              SelectProps={{ MenuProps: PERMISSIONS_MENU_PROPS }}
              slotProps={PERMISSIONS_SLOT_PROPS}
              sx={{ gridColumn: { sm: 'span 2' } }}
            />

            {!isEdit && (
              <Field.Text
                name="password"
                label="Temporary Password"
                type={showPassword ? 'text' : 'password'}
                sx={{ gridColumn: { sm: 'span 2' } }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Tooltip title="Generate password">
                        <IconButton edge="end" onClick={handleGeneratePassword}>
                          <Iconify icon="solar:refresh-bold" width={18} />
                        </IconButton>
                      </Tooltip>
                      <IconButton edge="end" onClick={() => setShowPassword((prev) => !prev)}>
                        <Iconify icon={showPassword ? 'solar:eye-closed-bold' : 'solar:eye-bold'} width={18} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" color="primary" sx={{ px: 3 }}>
            {isEdit ? 'Update' : 'Create'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
