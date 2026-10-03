import { z as zod } from 'zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { useAddSampleMutation, useUpdateSampleMutation } from 'src/store/Reducer/sample-api';
import { SAMPLE_STATUS_OPTIONS } from '../groups-config';
import { GROUP_ACCENT_COLORS, GROUP_ICON_OPTIONS } from '../group-icon-options';

// ----------------------------------------------------------------------

export const GroupQuickFormSchema = zod.object({
  name: zod.string().min(1, { message: 'Group name is required!' }),
  description: zod.string().min(1, { message: 'Description is required!' }),
  status: zod.string(),
  icon: zod.string().min(1, { message: 'Pick an icon!' }),
  accentColor: zod.string().min(1, { message: 'Pick an accent color!' }),
});

const EMPTY_VALUES = {
  name: '',
  description: '',
  status: 'active',
  icon: GROUP_ICON_OPTIONS[0].key,
  accentColor: GROUP_ACCENT_COLORS[0],
};

// ----------------------------------------------------------------------
// Single modal for both creating and editing a group. `currentGroup` being
// null/undefined means "create" mode; passing a row means "edit".
// ----------------------------------------------------------------------
export function GroupQuickForm({ currentGroup, open, onClose }) {
  const isEdit = Boolean(currentGroup);

  const [addGroup, { isLoading: isCreating }] = useAddSampleMutation();
  const [updateGroup, { isLoading: isUpdating }] = useUpdateSampleMutation();
  const isSubmitting = isEdit ? isUpdating : isCreating;

  const defaultValues = useMemo(
    () =>
      currentGroup
        ? {
            name: currentGroup.name || '',
            description: currentGroup.description || '',
            status: currentGroup.status || 'active',
            icon: currentGroup.icon || GROUP_ICON_OPTIONS[0].key,
            accentColor: currentGroup.accentColor || GROUP_ACCENT_COLORS[0],
          }
        : EMPTY_VALUES,
    [currentGroup]
  );

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(GroupQuickFormSchema),
    defaultValues,
  });

  const { reset, handleSubmit, watch, setValue } = methods;

  const selectedIcon = watch('icon');
  const selectedAccentColor = watch('accentColor');

  // Re-sync the form every time the modal opens, since one instance is
  // reused across the create action and every row's edit action.
  useEffect(() => {
    if (open) reset(defaultValues);
  }, [open, defaultValues, reset]);

  const handleClose = () => {
    reset(defaultValues);
    onClose();
  };

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (isEdit) {
        await updateGroup({ id: currentGroup._id, ...data }).unwrap();
        toast.success('Update success!');
      } else {
        await addGroup(data).unwrap();
        toast.success('Create success!');
      }
      handleClose();
    } catch (error) {
      toast.error(error?.data?.message || `Failed to ${isEdit ? 'update' : 'create'} group`);
      console.error(`${isEdit ? 'Update' : 'Create'} error:`, error);
    }
  });

  return (
    <Dialog fullWidth maxWidth={false} open={open} onClose={handleClose} PaperProps={{ sx: { maxWidth: 560 } }}>
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle sx={{ pb: 2 }}>{isEdit ? 'Edit Group' : 'New Group'}</DialogTitle>

        <DialogContent>
          {isEdit && currentGroup?.admin && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                mb: 3,
                p: 1.5,
                borderRadius: 1,
                bgcolor: (theme) => theme.palette.action.hover,
              }}
            >
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.2 }}>
                  Group Admin
                </Typography>
                <Typography variant="subtitle2">{currentGroup.admin}</Typography>
              </Box>
            </Box>
          )}

          <Box sx={{ pt: 1, mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              Pick An Icon
            </Typography>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ mb: 3 }}>
              {GROUP_ICON_OPTIONS.map((option) => {
                const selected = selectedIcon === option.key;
                return (
                  <ButtonBase
                    key={option.key}
                    onClick={() => setValue('icon', option.key, { shouldValidate: true, shouldDirty: true })}
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      bgcolor: selected ? selectedAccentColor : (theme) => theme.palette.action.hover,
                      transition: (theme) => theme.transitions.create(['background-color']),
                    }}
                  >
                    <Box component="img" src={selected ? option.light : option.dark} alt={option.label} sx={{ width: 20, height: 20 }} />
                  </ButtonBase>
                );
              })}
            </Stack>

            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              Accent Color
            </Typography>
            <Stack direction="row" spacing={1.25} flexWrap="wrap">
              {GROUP_ACCENT_COLORS.map((color) => {
                const selected = selectedAccentColor === color;
                return (
                  <ButtonBase
                    key={color}
                    onClick={() => setValue('accentColor', color, { shouldValidate: true, shouldDirty: true })}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      bgcolor: color,
                      outline: (theme) => (selected ? `2px solid ${theme.palette.text.primary}` : 'none'),
                      outlineOffset: 2,
                    }}
                  >
                    {selected && <Iconify icon="eva:checkmark-fill" width={16} sx={{ color: 'common.white' }} />}
                  </ButtonBase>
                );
              })}
            </Stack>
          </Box>

          <Box rowGap={3} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}>
            <Field.Text name="name" label="Group Name" sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Text name="description" label="Description" multiline rows={3} sx={{ gridColumn: { sm: 'span 2' } }} />

            <Field.Select name="status" label="Status" sx={{ gridColumn: { sm: 'span 2' } }}>
              {SAMPLE_STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Field.Select>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting} sx={{ px: 3 }}>
            {isEdit ? 'Update' : 'Create'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}

// import { z as zod } from 'zod';
// import { useEffect, useMemo } from 'react';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';

// import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
// import ButtonBase from '@mui/material/ButtonBase';
// import Dialog from '@mui/material/Dialog';
// import MenuItem from '@mui/material/MenuItem';
// import LoadingButton from '@mui/lab/LoadingButton';
// import DialogTitle from '@mui/material/DialogTitle';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';

// import { Iconify } from 'src/components/iconify';
// import { toast } from 'src/components/snackbar';
// import { Form, Field } from 'src/components/hook-form';

// import { useAddSampleMutation, useUpdateSampleMutation } from 'src/store/Reducer/sample-api';
// import { SAMPLE_STATUS_OPTIONS } from '../groups-config';
// import { GROUP_ACCENT_COLORS, GROUP_ICON_OPTIONS } from '../group-icon-options';

// // ----------------------------------------------------------------------

// export const GroupQuickFormSchema = zod.object({
//   name: zod.string().min(1, { message: 'Group name is required!' }),
//   description: zod.string().min(1, { message: 'Description is required!' }),
//   admin: zod.string().min(1, { message: 'Admin is required!' }),
//   status: zod.string(),
//   icon: zod.string().min(1, { message: 'Pick an icon!' }),
//   accentColor: zod.string().min(1, { message: 'Pick an accent color!' }),
// });

// const EMPTY_VALUES = {
//   name: '',
//   description: '',
//   admin: '',
//   status: 'active',
//   icon: GROUP_ICON_OPTIONS[0].key,
//   accentColor: GROUP_ACCENT_COLORS[0],
// };

// // ----------------------------------------------------------------------
// // Single modal for both creating and editing a group. `currentGroup` being
// // null/undefined means "create" mode; passing a row means "edit".
// // ----------------------------------------------------------------------
// export function GroupQuickForm({ currentGroup, open, onClose }) {
//   const isEdit = Boolean(currentGroup);

//   const [addGroup, { isLoading: isCreating }] = useAddSampleMutation();
//   const [updateGroup, { isLoading: isUpdating }] = useUpdateSampleMutation();
//   const isSubmitting = isEdit ? isUpdating : isCreating;

//   const defaultValues = useMemo(
//     () =>
//       currentGroup
//         ? {
//             name: currentGroup.name || '',
//             description: currentGroup.description || '',
//             admin: currentGroup.admin || '',
//             status: currentGroup.status || 'active',
//             icon: currentGroup.icon || GROUP_ICON_OPTIONS[0].key,
//             accentColor: currentGroup.accentColor || GROUP_ACCENT_COLORS[0],
//           }
//         : EMPTY_VALUES,
//     [currentGroup]
//   );

//   // Admin can only be reassigned to one of the group's existing members.
//   const adminOptions = useMemo(() => {
//     const members = currentGroup?.members || [];
//     const names = members.map((member) => member.name);
//     if (currentGroup?.admin && !names.includes(currentGroup.admin)) names.push(currentGroup.admin);
//     return names;
//   }, [currentGroup]);

//   const methods = useForm({
//     mode: 'all',
//     resolver: zodResolver(GroupQuickFormSchema),
//     defaultValues,
//   });

//   const { reset, handleSubmit, watch, setValue } = methods;

//   const selectedIcon = watch('icon');
//   const selectedAccentColor = watch('accentColor');

//   // Re-sync the form every time the modal opens, since one instance is
//   // reused across the create action and every row's edit action.
//   useEffect(() => {
//     if (open) reset(defaultValues);
//   }, [open, defaultValues, reset]);

//   const handleClose = () => {
//     reset(defaultValues);
//     onClose();
//   };

//   const onSubmit = handleSubmit(async (data) => {
//     try {
//       if (isEdit) {
//         await updateGroup({ id: currentGroup._id, ...data }).unwrap();
//         toast.success('Update success!');
//       } else {
//         await addGroup(data).unwrap();
//         toast.success('Create success!');
//       }
//       handleClose();
//     } catch (error) {
//       toast.error(error?.data?.message || `Failed to ${isEdit ? 'update' : 'create'} group`);
//       console.error(`${isEdit ? 'Update' : 'Create'} error:`, error);
//     }
//   });

//   return (
//     <Dialog fullWidth maxWidth={false} open={open} onClose={handleClose} PaperProps={{ sx: { maxWidth: 560 } }}>
//       <Form methods={methods} onSubmit={onSubmit}>
//         <DialogTitle>{isEdit ? 'Edit Group' : 'New Group'}</DialogTitle>

//         <DialogContent>
//           <Box sx={{ pt: 1, mb: 3 }}>
//             <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
//               Pick An Icon
//             </Typography>
//             <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ mb: 3 }}>
//               {GROUP_ICON_OPTIONS.map((option) => {
//                 const selected = selectedIcon === option.key;
//                 return (
//                   <ButtonBase
//                     key={option.key}
//                     onClick={() => setValue('icon', option.key, { shouldValidate: true, shouldDirty: true })}
//                     sx={{
//                       width: 44,
//                       height: 44,
//                       borderRadius: '50%',
//                       bgcolor: selected ? selectedAccentColor : (theme) => theme.palette.action.hover,
//                       transition: (theme) => theme.transitions.create(['background-color']),
//                     }}
//                   >
//                     <Box component="img" src={selected ? option.light : option.dark} alt={option.label} sx={{ width: 20, height: 20 }} />
//                   </ButtonBase>
//                 );
//               })}
//             </Stack>

//             <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
//               Accent Color
//             </Typography>
//             <Stack direction="row" spacing={1.25} flexWrap="wrap">
//               {GROUP_ACCENT_COLORS.map((color) => {
//                 const selected = selectedAccentColor === color;
//                 return (
//                   <ButtonBase
//                     key={color}
//                     onClick={() => setValue('accentColor', color, { shouldValidate: true, shouldDirty: true })}
//                     sx={{
//                       width: 32,
//                       height: 32,
//                       borderRadius: '50%',
//                       bgcolor: color,
//                       outline: (theme) => (selected ? `2px solid ${theme.palette.text.primary}` : 'none'),
//                       outlineOffset: 2,
//                     }}
//                   >
//                     {selected && <Iconify icon="eva:checkmark-fill" width={16} sx={{ color: 'common.white' }} />}
//                   </ButtonBase>
//                 );
//               })}
//             </Stack>
//           </Box>

//           <Box rowGap={3} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}>
//             <Field.Text name="name" label="Group Name" sx={{ gridColumn: { sm: 'span 2' } }} />

//             <Field.Select name="admin" label="Admin" sx={{ gridColumn: { sm: 'span 2' } }}>
//               {adminOptions.map((name) => (
//                 <MenuItem key={name} value={name}>
//                   {name}
//                 </MenuItem>
//               ))}
//             </Field.Select>

//             <Field.Text name="description" label="Description" multiline rows={3} sx={{ gridColumn: { sm: 'span 2' } }} />

//             <Field.Select name="status" label="Status" sx={{ gridColumn: { sm: 'span 2' } }}>
//               {SAMPLE_STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
//                 <MenuItem key={option.value} value={option.value}>
//                   {option.label}
//                 </MenuItem>
//               ))}
//             </Field.Select>
//           </Box>
//         </DialogContent>

//         <DialogActions>
//           <Button variant="outlined" onClick={handleClose}>
//             Cancel
//           </Button>

//           <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting} sx={{ px: 3 }}>
//             {isEdit ? 'Update' : 'Create'}
//           </LoadingButton>
//         </DialogActions>
//       </Form>
//     </Dialog>
//   );
// }
