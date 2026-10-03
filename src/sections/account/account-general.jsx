import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { isValidPhoneNumber } from 'react-phone-number-input/input';
import { z as zod } from 'zod';

import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { fData } from 'src/utils/format-number';

import { Field, Form, schemaHelper } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';

import { useMockedUser } from 'src/auth/hooks';

function TwoFactorAuth() {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState('');
  const [confirming, setConfirming] = useState(false);

  const handleToggle = async (event) => {
    const { checked } = event.target;

    if (!checked) {
      setEnabled(false);
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOtp('');
  };

  const handleConfirmOtp = async () => {
    setConfirming(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setConfirming(false);
    setEnabled(true);
    toast.success('Two-factor authentication enabled!');
    handleClose();
  };

  return (
    <>
      <Stack direction="row" alignItems="center">
        {loading ? (
          <LinearProgress sx={{ width: 20, height: 3, mx: 1.25, borderRadius: 1 }} />
        ) : (
          <FormControlLabel control={<Switch checked={enabled} onChange={handleToggle} />} label={null} sx={{ mx: 0 }} />
        )}

        <Box sx={{ ml: loading ? 1.5 : 0 }}>
          <Typography variant="subtitle2">Two-factor authentication</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Add an extra layer of security to your account
          </Typography>
        </Box>
      </Stack>

      <Dialog fullWidth maxWidth="xs" open={open} onClose={handleClose}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          Setup Two-Factor Authentication
          <IconButton onClick={handleClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pb: 2 }}>
          <Stack spacing={3} alignItems="center" sx={{ pb: 1 }}>
            <Box component="img" src="/assets/icons/two-factor-qr.svg" alt="Two-factor authentication QR code" sx={{ width: 200, height: 200, borderRadius: 1 }} />

            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
              Scan the QR code with your authenticator app and enter the OTP below.
            </Typography>

            <TextField fullWidth value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="Enter OTP" />

            <LoadingButton fullWidth size="large" variant="contained" loading={confirming} disabled={!otp} onClick={handleConfirmOtp}>
              Confirm OTP
            </LoadingButton>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
}

const MAX_AVATAR_SIZE = 5242880;

const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/avif', 'image/gif'];

export const UpdateUserSchema = zod.object({
  displayName: zod.string().min(1, { message: 'Name is required!' }),
  email: zod.string().min(1, { message: 'Email is required!' }).email({ message: 'Email must be a valid email address!' }),
  photoURL: schemaHelper
    .file({
      message: { required_error: 'Avatar is required!' },
    })
    .refine((value) => typeof value === 'string' || !(value instanceof File) || value.size <= MAX_AVATAR_SIZE, {
      message: `Image size must be less than ${fData(MAX_AVATAR_SIZE)}`,
    })
    .refine((value) => typeof value === 'string' || !(value instanceof File) || ACCEPTED_IMAGE_TYPES.includes(value.type), {
      message: 'Only PNG, JPG, JPEG, WEBP, AVIF and GIF images are allowed',
    }),
  phoneNumber: schemaHelper.phoneNumber({ isValidPhoneNumber }),
});

export function AccountGeneral() {
  const { user } = useMockedUser();

  const defaultValues = {
    displayName: user?.displayName || '',
    email: user?.email || '',
    photoURL: user?.photoURL || null,
    phoneNumber: user?.phoneNumber || '',
  };

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(UpdateUserSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success('Update success!');
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card
            sx={{
              pt: 5,
              pb: 5,
              px: 3,
              textAlign: 'center',
            }}
          >
            <Field.UploadAvatar
              name="photoURL"
              maxSize={5242880}
              accept={{
                'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif'],
              }}
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 3,
                    mx: 'auto',
                    display: 'block',
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  Allowed *.png, *.jpg, *.jpeg, *.webp, *.avif, *.gif
                  <br /> max size of {fData(5242880)}
                </Typography>
              }
            />
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Stack spacing={3}>
            <Card sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Personal Information
              </Typography>

              <Box
                rowGap={3}
                columnGap={2}
                display="grid"
                gridTemplateColumns={{
                  xs: 'repeat(1, 1fr)',
                  sm: 'repeat(2, 1fr)',
                }}
              >
                <Field.Text name="displayName" label="Full Name" sx={{ gridColumn: { sm: '1 / -1' } }} />
                <Field.Text name="email" label="Email address" />
                <Field.Phone name="phoneNumber" label="Phone number" />
              </Box>
            </Card>

            <Card sx={{ p: 3 }}>
              <TwoFactorAuth />
            </Card>
          </Stack>
        </Grid>
      </Grid>

      <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={2} sx={{ mt: 3 }}>
        <Button variant="outlined" color="inherit">
          Cancel
        </Button>

        <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting}>
          Save changes
        </LoadingButton>
      </Stack>
    </Form>
  );
}
