import { z as zod } from 'zod';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { resetMockDatabase } from 'src/services';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { ErrorState, LoadingState } from 'src/components/shop/common';
import { useConfirm, adminCardSx, AdminPageHeader } from 'src/components/shop/admin';

import { useGetSettingsQuery, useUpdateSettingsMutation } from 'src/store/Reducer/shop-api';

const pkr = { InputProps: { startAdornment: <InputAdornment position="start">PKR</InputAdornment> } };
const url = zod.union([zod.literal(''), zod.string().trim().url('Enter a full URL starting with https://')]);
const phone = zod.string().trim().min(7, 'Enter a valid phone number');

const GROUPS = [
  {
    key: 'store',
    label: 'Store',
    icon: 'solar:shop-2-bold-duotone',
    description: 'Shown in the store footer, invoices and customer messages.',
    schema: zod.object({
      name: zod.string().trim().min(2, 'Store name is required'),
      phone,
      whatsapp: phone,
      email: zod.string().trim().email('Enter a valid email'),
      address: zod.string().trim().min(5, 'Address is required'),
      hours: zod.string().optional(),
    }),
    fields: [
      { name: 'name', label: 'Store name *', full: true },
      { name: 'phone', label: 'Phone *' },
      { name: 'whatsapp', label: 'WhatsApp number *', helperText: 'Used for the chat button on the store' },
      { name: 'email', label: 'Email *', type: 'email' },
      { name: 'hours', label: 'Opening hours' },
      { name: 'address', label: 'Address *', multiline: true, full: true },
    ],
  },
  {
    key: 'shipping',
    label: 'Shipping',
    icon: 'solar:delivery-bold-duotone',
    description: 'Delivery charges applied in the cart and checkout.',
    schema: zod.object({
      standardFee: zod.number().min(0),
      nationwideFee: zod.number().min(0),
      freeShippingThreshold: zod.number().min(0),
      standardDays: zod.string().min(1, 'Required'),
      nationwideDays: zod.string().min(1, 'Required'),
    }),
    fields: [
      { name: 'standardFee', label: 'Standard delivery fee (store city)', type: 'number', ...pkr },
      { name: 'standardDays', label: 'Standard delivery time' },
      { name: 'nationwideFee', label: 'Nationwide delivery fee', type: 'number', ...pkr },
      { name: 'nationwideDays', label: 'Nationwide delivery time' },
      { name: 'freeShippingThreshold', label: 'Free shipping above', type: 'number', helperText: '0 disables free shipping', full: true, ...pkr },
    ],
  },
  {
    key: 'payment',
    label: 'Payment',
    icon: 'solar:card-bold-duotone',
    description: 'Payment options offered at checkout.',
    schema: zod.object({ codEnabled: zod.boolean(), onlineEnabled: zod.boolean(), bankTransferEnabled: zod.boolean(), bankDetails: zod.string().optional() }),
    fields: [
      { name: 'codEnabled', label: 'Cash on Delivery', kind: 'switch', full: true },
      { name: 'onlineEnabled', label: 'Online payments (requires payment gateway integration)', kind: 'switch', full: true },
      { name: 'bankTransferEnabled', label: 'Show bank transfer details at checkout', kind: 'switch', full: true },
      { name: 'bankDetails', label: 'Bank account details', multiline: true, full: true },
    ],
  },
  {
    key: 'tax',
    label: 'Tax',
    icon: 'solar:bill-list-bold-duotone',
    description: 'Sales tax applied to orders.',
    schema: zod.object({ enabled: zod.boolean(), rate: zod.number().min(0).max(50, 'Maximum 50%'), pricesIncludeTax: zod.boolean() }),
    fields: [
      { name: 'enabled', label: 'Charge sales tax', kind: 'switch', full: true },
      { name: 'rate', label: 'Tax rate', type: 'number', InputProps: { endAdornment: <InputAdornment position="end">%</InputAdornment> } },
      { name: 'pricesIncludeTax', label: 'Product prices already include tax', kind: 'switch', full: true },
    ],
  },
  {
    key: 'social',
    label: 'Social',
    icon: 'solar:share-circle-bold-duotone',
    description: 'Links shown in the store footer. Leave empty to hide.',
    schema: zod.object({ facebook: url, instagram: url, tiktok: url, youtube: url }),
    fields: [
      { name: 'facebook', label: 'Facebook', icon: 'ri:facebook-fill' },
      { name: 'instagram', label: 'Instagram', icon: 'ri:instagram-line' },
      { name: 'tiktok', label: 'TikTok', icon: 'ri:tiktok-fill' },
      { name: 'youtube', label: 'YouTube', icon: 'ri:youtube-fill' },
    ],
  },
  {
    key: 'seo',
    label: 'SEO',
    icon: 'solar:magnifer-bold-duotone',
    description: 'How your store appears in Google search results.',
    schema: zod.object({
      title: zod.string().trim().min(10, 'At least 10 characters').max(70, 'Keep under 70 characters'),
      description: zod.string().trim().max(160, 'Keep under 160 characters'),
      keywords: zod.string().optional(),
    }),
    fields: [
      { name: 'title', label: 'Meta title *', full: true, counter: 70 },
      { name: 'description', label: 'Meta description', multiline: true, full: true, counter: 160 },
      { name: 'keywords', label: 'Keywords', full: true, helperText: 'Comma separated' },
    ],
  },
  {
    key: 'notifications',
    label: 'Notifications',
    icon: 'solar:bell-bing-bold-duotone',
    description: 'Emails sent to the store team.',
    schema: zod.object({
      newOrderEmail: zod.boolean(),
      lowStockAlert: zod.boolean(),
      reviewAlert: zod.boolean(),
      dailySummary: zod.boolean(),
      notificationEmail: zod.string().trim().email('Enter a valid email'),
    }),
    fields: [
      { name: 'notificationEmail', label: 'Send notifications to *', type: 'email', full: true },
      { name: 'newOrderEmail', label: 'New order placed', kind: 'switch', full: true },
      { name: 'lowStockAlert', label: 'Product running low on stock', kind: 'switch', full: true },
      { name: 'reviewAlert', label: 'New review awaiting approval', kind: 'switch', full: true },
      { name: 'dailySummary', label: 'Daily sales summary', kind: 'switch', full: true },
    ],
  },
];

function GroupForm({ group, values }) {
  const [updateSettings] = useUpdateSettingsMutation();
  const methods = useForm({ resolver: zodResolver(group.schema), defaultValues: values });
  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = methods;

  useEffect(() => {
    reset(values);
  }, [values, reset]);

  const onSubmit = handleSubmit(async (data) => {
    const result = await updateSettings({ group: group.key, values: data });
    if (result.error) toast.error(result.error.message);
    else toast.success(`${group.label} settings saved`);
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Typography variant="h6" component="h2">
        {group.label} settings
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        {group.description}
      </Typography>

      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
        {group.fields.map(({ name, label, kind, full, multiline, icon, counter, helperText, ...rest }) => (
          <Box key={name} sx={{ gridColumn: full ? { md: 'span 2' } : undefined }}>
            {kind === 'switch' ? (
              <Field.Switch name={name} label={label} />
            ) : (
              <Field.Text
                name={name}
                label={label}
                multiline={multiline}
                minRows={multiline ? 3 : undefined}
                helperText={counter ? `${watch(name)?.length ?? 0}/${counter}` : helperText}
                {...(icon && {
                  InputProps: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify icon={icon} />
                      </InputAdornment>
                    ),
                  },
                })}
                {...rest}
              />
            )}
          </Box>
        ))}
      </Box>

      <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ mt: 3 }}>
        <Button color="inherit" variant="outlined" disabled={!isDirty} onClick={() => reset(values)}>
          Discard
        </Button>
        <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting} disabled={!isDirty} startIcon={<Iconify icon="solar:diskette-bold" />}>
          Save changes
        </LoadingButton>
      </Stack>
    </Form>
  );
}

export function SettingsView() {
  const query = useGetSettingsQuery();
  const [tab, setTab] = useState(GROUPS[0].key);
  const { confirm, dialog } = useConfirm();
  const group = GROUPS.find((g) => g.key === tab);

  if (query.isLoading) return <LoadingState label="Loading settings…" />;
  if (query.isError) return <ErrorState description={query.error?.message} onRetry={query.refetch} />;

  return (
    <>
      <AdminPageHeader title="Settings" subtitle="Store information, delivery, payments and more" links={[{ name: 'Settings' }]} />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '240px minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Card sx={{ ...adminCardSx, p: 1 }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            orientation="vertical"
            variant="scrollable"
            aria-label="Settings sections"
            sx={{
              display: { xs: 'none', md: 'flex' },
              '& .MuiTab-root': { justifyContent: 'flex-start', minHeight: 44, px: 1.5, borderRadius: 1, mr: 0 },
              '& .Mui-selected': { bgcolor: 'primary.lighter' },
              '& .MuiTabs-indicator': { display: 'none' },
            }}
          >
            {GROUPS.map((g) => (
              <Tab key={g.key} value={g.key} label={g.label} icon={<Iconify icon={g.icon} />} iconPosition="start" />
            ))}
          </Tabs>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" allowScrollButtonsMobile aria-label="Settings sections" sx={{ display: { md: 'none' } }}>
            {GROUPS.map((g) => (
              <Tab key={g.key} value={g.key} label={g.label} />
            ))}
          </Tabs>
        </Card>

        <Stack spacing={3}>
          <Card sx={{ ...adminCardSx, p: { xs: 2.5, md: 3 } }}>
            <GroupForm key={group.key} group={group} values={query.data[group.key]} />
          </Card>

          <Card sx={{ ...adminCardSx, p: { xs: 2.5, md: 3 }, borderColor: 'error.light' }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} justifyContent="space-between">
              <Box>
                <Typography variant="subtitle1" sx={{ color: 'error.main' }}>
                  Reset demo data
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Restores all products, orders, customers and content to the original sample data. This affects this browser only.
                </Typography>
              </Box>
              <Button
                variant="outlined"
                color="error"
                sx={{ flexShrink: 0 }}
                startIcon={<Iconify icon="solar:restart-bold" />}
                onClick={() =>
                  confirm({
                    title: 'Reset all store data?',
                    content: 'Every change made in the admin panel and every test order will be lost.',
                    confirmLabel: 'Reset data',
                    onConfirm: async () => {
                      resetMockDatabase();
                      window.location.reload();
                    },
                  })
                }
              >
                Reset data
              </Button>
            </Stack>
          </Card>
        </Stack>
      </Box>
      {dialog}
    </>
  );
}
