import { z as zod } from 'zod';
import dayjs from 'dayjs';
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
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

import { DEPARTMENTS, STATUS_OPTIONS } from '../admin-users-config';

// ----------------------------------------------------------------------

function generatePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

// "Access Expired" is derived, never chosen
const EDITABLE_STATUS_OPTIONS = STATUS_OPTIONS.filter((option) => option.value !== 'all' && option.value !== 'Expired');

const DEFAULT_TEMPORARY_DAYS = 7;

export const AdminUserQuickFormSchema = zod
  .object({
    name: zod.string().trim().min(1, { message: 'Name is required!' }),
    email: zod.string().min(1, { message: 'Email is required!' }).email({ message: 'Must be a valid email!' }),
    phone: zod.string().optional(),
    department: zod.string().min(1, { message: 'Department is required!' }),
    roleId: zod.string().min(1, { message: 'Role is required!' }),
    status: zod.string(),
    refundLimit: zod.coerce.number({ invalid_type_error: 'Enter an amount' }).min(0, { message: 'Can’t be negative' }),
    payoutLimit: zod.coerce.number({ invalid_type_error: 'Enter an amount' }).min(0, { message: 'Can’t be negative' }),
    isTemporary: zod.boolean(),
    accessExpiresAt: zod.string().nullable(),
    password: zod.string().optional(),
    isEdit: zod.boolean(),
  })
  .refine((data) => data.isEdit || (data.password && data.password.length >= 8), {
    message: 'Temporary password must be at least 8 characters!',
    path: ['password'],
  })
  .refine((data) => !data.isTemporary || (data.accessExpiresAt && dayjs(data.accessExpiresAt).isAfter(dayjs())), {
    message: 'Pick a date in the future',
    path: ['accessExpiresAt'],
  });

const EMPTY_VALUES = {
  name: '',
  email: '',
  phone: '',
  department: '',
  roleId: '',
  status: 'Active',
  refundLimit: 0,
  payoutLimit: 0,
  isTemporary: false,
  accessExpiresAt: null,
  password: '',
};

function SectionTitle({ children }) {
  return (
    <Typography variant="overline" color="text.secondary" sx={{ gridColumn: { sm: 'span 2' }, mt: 1, mb: -1.5 }}>
      {children}
    </Typography>
  );
}

// ----------------------------------------------------------------------
// One dialog for creating and editing an admin — a null `currentUser`
// means create. Permissions come from the chosen role; per-admin grants
// and revokes live on the admin's detail page. Raising approval limits is
// routed to maker–checker by the caller rather than applied here.
// ----------------------------------------------------------------------

export function AdminUserQuickForm({ currentUser, open, onClose, onSave, roles = [], existingEmails = [] }) {
  const isEdit = Boolean(currentUser);
  const [showPassword, setShowPassword] = useState(false);

  const defaultValues = useMemo(
    () =>
      currentUser
        ? {
            name: currentUser.name || '',
            email: currentUser.email || '',
            phone: currentUser.phone || '',
            department: currentUser.department || '',
            roleId: currentUser.roleId || '',
            status: currentUser.status || 'Active',
            refundLimit: currentUser.approvalLimits?.refund ?? 0,
            payoutLimit: currentUser.approvalLimits?.payout ?? 0,
            isTemporary: Boolean(currentUser.accessExpiresAt),
            accessExpiresAt: currentUser.accessExpiresAt || null,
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

  const { reset, watch, setValue, setError, handleSubmit } = methods;

  const department = watch('department');
  const roleId = watch('roleId');
  const isTemporary = watch('isTemporary');

  // The system Super Admin role is seeded, never assigned from here
  const departmentRoles = useMemo(() => roles.filter((role) => !role.isSystem && role.department === department), [roles, department]);

  useEffect(() => {
    if (open) reset(defaultValues);
  }, [open, defaultValues, reset]);

  // Keep the role consistent with the department
  useEffect(() => {
    if (roleId && !departmentRoles.some((role) => role.id === roleId)) setValue('roleId', '');
  }, [departmentRoles, roleId, setValue]);

  useEffect(() => {
    if (isTemporary && !methods.getValues('accessExpiresAt')) {
      setValue('accessExpiresAt', dayjs().add(DEFAULT_TEMPORARY_DAYS, 'day').endOf('day').format(), { shouldValidate: true });
    }
  }, [isTemporary, methods, setValue]);

  const handleClose = () => {
    reset(defaultValues);
    setShowPassword(false);
    onClose();
  };

  const handleGeneratePassword = () => {
    setValue('password', generatePassword(), { shouldValidate: true });
    setShowPassword(true);
  };

  const onSubmit = handleSubmit((data) => {
    const email = data.email.trim().toLowerCase();

    if (!isEdit && existingEmails.includes(email)) {
      setError('email', { message: 'An administrator with this email already exists' });
      return;
    }

    const payload = {
      name: data.name.trim(),
      email,
      phone: data.phone?.trim() || '',
      department: data.department,
      roleId: data.roleId,
      status: data.status,
      approvalLimits: { refund: data.refundLimit, payout: data.payoutLimit },
      accessExpiresAt: data.isTemporary ? data.accessExpiresAt : null,
      ...(!isEdit && { tempPassword: data.password }),
    };

    onSave(payload, { isEdit, currentUser });
    handleClose();
  });

  return (
    <Dialog fullWidth maxWidth={false} open={open} onClose={handleClose} PaperProps={{ sx: { maxWidth: 640 } }}>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{isEdit ? 'Edit Administrator' : 'New Administrator'}</DialogTitle>

        <DialogContent dividers>
          <Box rowGap={3} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}>
            <SectionTitle>Account</SectionTitle>

            <Field.Text name="name" label="Full Name" sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Text name="email" label="Email" disabled={isEdit} helperText={isEdit ? 'Email cannot be changed' : undefined} />

            <Field.Text name="phone" label="Phone (optional)" />

            <SectionTitle>Access</SectionTitle>

            <Field.Select name="department" label="Department">
              {DEPARTMENTS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>

            <Field.Select name="roleId" label="Role" disabled={!department} helperText={department ? undefined : 'Choose a department first'}>
              {departmentRoles.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </Field.Select>

            {isEdit && (
              <Field.Select name="status" label="Status" sx={{ gridColumn: { sm: 'span 2' } }}>
                {EDITABLE_STATUS_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Field.Select>
            )}

            <SectionTitle>Approval limits (per transaction)</SectionTitle>

            <Field.Text
              name="refundLimit"
              label="Refund limit"
              type="number"
              InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
              helperText="0 = cannot approve refunds"
            />

            <Field.Text
              name="payoutLimit"
              label="Payout limit"
              type="number"
              InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
              helperText="0 = cannot approve payouts"
            />

            <Typography variant="caption" color="text.secondary" sx={{ gridColumn: { sm: 'span 2' }, mt: -1.5 }}>
              Any increase is sent to a second administrator for approval before it takes effect.
            </Typography>

            <SectionTitle>Temporary access</SectionTitle>

            <Field.Switch name="isTemporary" label="Access expires automatically" sx={{ gridColumn: { sm: 'span 2' } }} />

            {isTemporary && <Field.DatePicker name="accessExpiresAt" label="Access expires on" minDate={dayjs().add(1, 'day')} sx={{ gridColumn: { sm: 'span 2' } }} />}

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
