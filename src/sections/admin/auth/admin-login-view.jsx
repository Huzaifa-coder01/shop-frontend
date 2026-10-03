import { useState } from 'react';
import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { Helmet } from 'react-helmet-async';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { CONFIG } from 'src/config-global';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { Media, AppLogo, GoldDivider } from 'src/components/shop/common';

import { DEMO_ADMIN_CREDENTIALS } from 'src/data/mock-admins';
import { useAdminSession } from 'src/features/admin/use-admin-session';

// ----------------------------------------------------------------------

const LoginSchema = zod.object({
  email: zod.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: zod.string().min(1, 'Password is required'),
});

const HIGHLIGHTS = [
  { icon: 'solar:cart-large-2-bold-duotone', text: 'Manage orders and deliveries' },
  { icon: 'solar:bag-4-bold-duotone', text: 'Update products, prices and stock' },
  { icon: 'solar:monitor-smartphone-bold-duotone', text: 'Control your homepage in real time' },
];

// Only allow returning to admin pages (prevents open redirects)
const safeReturnTo = (value) => (value && value.startsWith(`${paths.admin.root}/`) ? value : null);

export function AdminLoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAdminSession();
  const showPassword = useBoolean();
  const [error, setError] = useState('');

  const methods = useForm({ resolver: zodResolver(LoginSchema), defaultValues: { email: '', password: '' } });
  const {
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (values) => {
    setError('');
    try {
      const admin = await signIn(values);
      toast.success(`Welcome back, ${admin.basicInfo.name}!`);
      const returnTo = safeReturnTo(searchParams.get('returnTo'));
      router.replace(returnTo ?? paths.admin.root);
    } catch (err) {
      setError(err.message);
    }
  });

  const fillDemo = () => {
    setValue('email', DEMO_ADMIN_CREDENTIALS.email, { shouldValidate: true });
    setValue('password', DEMO_ADMIN_CREDENTIALS.password, { shouldValidate: true });
  };

  return (
    <>
      <Helmet>
        <title>{`Admin Sign In - ${CONFIG.site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr', lg: '1.1fr 1fr' }, bgcolor: 'background.default' }}>
        {/* Brand panel */}
        <Box sx={{ position: 'relative', display: { xs: 'none', md: 'block' }, bgcolor: 'primary.darker', overflow: 'hidden' }}>
          <Media src="/assets/images/shop/hero/hero-white-dupatta.jpg" alt="" ratio="auto" sx={{ position: 'absolute', inset: 0, '& img': { objectPosition: '50% 25%' } }} />
          <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(48,12,19,0.35) 0%, rgba(48,12,19,0.92) 70%)' }} />
          <Stack justifyContent="space-between" sx={{ position: 'relative', height: 1, p: 6, color: 'common.white' }}>
            <AppLogo href={paths.shop.root} inverted size={48} />
            <Box>
              <Typography variant="h2" sx={{ maxWidth: 440 }}>
                Run your store with grace.
              </Typography>
              <GoldDivider align="left" sx={{ my: 2 }} />
              <Stack spacing={1.5}>
                {HIGHLIGHTS.map((item) => (
                  <Stack key={item.text} direction="row" spacing={1.5} alignItems="center">
                    <Iconify icon={item.icon} width={24} sx={{ color: 'secondary.light' }} />
                    <Typography variant="body1" sx={{ color: 'grey.300' }}>
                      {item.text}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Form panel */}
        <Stack justifyContent="center" alignItems="center" sx={{ px: { xs: 2.5, sm: 6 }, py: 6 }}>
          <Box sx={{ width: 1, maxWidth: 420 }}>
            <Box sx={{ display: { md: 'none' }, mb: 4 }}>
              <AppLogo href={paths.shop.root} size={44} />
            </Box>

            <Typography variant="overline" sx={{ color: 'secondary.dark', letterSpacing: '0.2em' }}>
              Admin Panel
            </Typography>
            <Typography variant="h3" component="h1" sx={{ mt: 0.5 }}>
              Sign in
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1, mb: 4 }}>
              Enter your admin email and password to manage New Insaf Cloth House.
            </Typography>

            {!!error && (
              <Alert severity="error" sx={{ mb: 3 }} role="alert">
                {error}
              </Alert>
            )}

            <Form methods={methods} onSubmit={onSubmit}>
              <Stack spacing={2.5}>
                <Field.Text name="email" label="Email address" type="email" autoComplete="username" autoFocus inputProps={{ autoComplete: 'username' }} />
                <Field.Text
                  name="password"
                  label="Password"
                  type={showPassword.value ? 'text' : 'password'}
                  inputProps={{ autoComplete: 'current-password' }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={showPassword.onToggle} edge="end" aria-label={showPassword.value ? 'Hide password' : 'Show password'}>
                          <Iconify icon={showPassword.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <LoadingButton type="submit" size="large" variant="contained" color="primary" loading={isSubmitting} sx={{ height: 52 }}>
                  Sign in
                </LoadingButton>
              </Stack>
            </Form>

            {/* Mock mode helper — remove once real authentication is connected */}
            <Alert
              severity="info"
              icon={<Iconify icon="solar:key-minimalistic-square-bold-duotone" />}
              sx={{ mt: 3, bgcolor: 'secondary.lighter', color: 'secondary.darker', '& .MuiAlert-icon': { color: 'secondary.dark' } }}
              action={
                <Button size="small" color="inherit" onClick={fillDemo}>
                  Use
                </Button>
              }
            >
              <Typography variant="caption" component="div">
                Demo account: <strong>{DEMO_ADMIN_CREDENTIALS.email}</strong>
              </Typography>
              <Typography variant="caption" component="div">
                Password: <strong>{DEMO_ADMIN_CREDENTIALS.password}</strong>
              </Typography>
            </Alert>

            <Link component={RouterLink} href={paths.shop.root} variant="body2" color="text.secondary" sx={{ mt: 4, display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
              <Iconify icon="eva:arrow-back-fill" width={16} />
              Back to store
            </Link>
          </Box>
        </Stack>
      </Box>
    </>
  );
}
