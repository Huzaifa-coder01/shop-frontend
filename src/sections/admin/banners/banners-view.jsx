import { z as zod } from 'zod';
import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from '@mui/material/Autocomplete';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fShopDate, fInputDate } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { PromoBanner } from 'src/components/shop/ecommerce';
import { StatusChip, ErrorState, EmptyState, LoadingState, ImageUploader } from 'src/components/shop/common';
import { useConfirm, adminCardSx, AdminPageHeader } from 'src/components/shop/admin';

import { STORE_NAV } from 'src/layouts/store/nav-config';
import { getBannerState } from 'src/features/homepage/banner-utils';
import { useHomepage } from 'src/features/homepage/use-homepage';
import { useGetBannersQuery, useCreateBannerMutation, useDeleteBannerMutation, useUpdateBannerMutation } from 'src/store/Reducer/shop-api';

const LINKS = STORE_NAV.map((n) => n.href);

const BannerSchema = zod
  .object({
    title: zod.string().trim().min(3, 'Banner title is required'),
    subtitle: zod.string().max(160, 'Keep it under 160 characters').optional(),
    image: zod.string().nullable(),
    ctaText: zod.string().trim().min(2, 'Button text is required'),
    ctaLink: zod.string().trim().startsWith('/', 'Links should start with /, e.g. /sale'),
    startDate: zod.string().min(1, 'Start date is required'),
    endDate: zod.string().min(1, 'End date is required'),
    active: zod.boolean(),
  })
  .refine((d) => d.endDate >= d.startDate, { message: 'End date must be on or after the start date', path: ['endDate'] });

const EMPTY = {
  title: '',
  subtitle: '',
  image: null,
  ctaText: 'Shop Now',
  ctaLink: '/products',
  startDate: fInputDate(new Date()),
  endDate: fInputDate(new Date(Date.now() + 30 * 864e5)),
  active: true,
};

function BannerDialog({ open, banner, onClose }) {
  const [createBanner] = useCreateBannerMutation();
  const [updateBanner] = useUpdateBannerMutation();
  const methods = useForm({ resolver: zodResolver(BannerSchema), defaultValues: EMPTY });
  const { reset, control, handleSubmit, formState } = methods;
  const values = useWatch({ control });

  useEffect(() => {
    if (open) reset(banner ? { ...EMPTY, ...banner, image: banner.image ?? null } : EMPTY);
  }, [open, banner, reset]);

  const onSubmit = handleSubmit(async (data) => {
    const payload = banner ? data : { ...data, artwork: { base: '#12493B', accent: '#A7D3BE', motif: 'damask' } };
    const result = banner ? await updateBanner({ id: banner.id, ...payload }) : await createBanner(payload);
    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success(banner ? 'Banner saved' : 'Banner created');
    onClose();
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper">
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{banner ? 'Edit banner' : 'New banner'}</DialogTitle>
        <DialogContent dividers>
          <Typography variant="subtitle2" component="p">
            Preview
          </Typography>
          <PromoBanner compact disableLink banner={{ ...banner, ...values }} sx={{ mt: 1, mb: 3 }} />

          <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
            <Field.Text name="title" label="Banner title *" sx={{ gridColumn: { sm: 'span 2' } }} />
            <Field.Text name="subtitle" label="Subtitle" multiline minRows={2} sx={{ gridColumn: { sm: 'span 2' } }} />
            <Field.Text name="ctaText" label="Button text *" />
            <Controller
              name="ctaLink"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  freeSolo
                  options={LINKS}
                  value={field.value ?? ''}
                  onChange={(_, v) => field.onChange(v ?? '')}
                  onInputChange={(_, v) => field.onChange(v)}
                  renderInput={(params) => <TextField {...params} label="Button link *" error={!!error} helperText={error?.message} />}
                />
              )}
            />
            <Field.Text name="startDate" label="Start date *" type="date" InputLabelProps={{ shrink: true }} />
            <Field.Text name="endDate" label="End date *" type="date" InputLabelProps={{ shrink: true }} />
            <Box sx={{ gridColumn: { sm: 'span 2' } }}>
              <Controller
                name="image"
                control={control}
                render={({ field }) => (
                  <ImageUploader
                    label="Banner image"
                    multiple={false}
                    ratio="1 / 1"
                    maxDimension={1200}
                    value={field.value ? [field.value] : []}
                    onChange={(list) => field.onChange(list[0] ?? null)}
                    helperText="Square or portrait photos work best — the outfit is shown beside the text."
                  />
                )}
              />
            </Box>
            <Field.Switch name="active" label="Active" />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" color="primary" loading={formState.isSubmitting}>
            {banner ? 'Save banner' : 'Create banner'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}

export function BannersView() {
  const query = useGetBannersQuery();
  const { byId } = useHomepage();
  const [updateBanner] = useUpdateBannerMutation();
  const [deleteBanner] = useDeleteBannerMutation();
  const { confirm, dialog } = useConfirm();
  const [editing, setEditing] = useState(null);
  const featuredId = byId.promo?.content?.bannerId;

  let content;
  if (query.isLoading) content = <LoadingState label="Loading banners…" />;
  else if (query.isError) content = <ErrorState description={query.error?.message} onRetry={query.refetch} />;
  else if (!query.data.length) content = <EmptyState icon="solar:gallery-wide-linear" title="No banners yet" actionLabel="Create banner" onAction={() => setEditing({})} />;
  else
    content = (
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' } }}>
        {query.data.map((banner) => {
          const state = getBannerState(banner);
          return (
            <Card key={banner.id} sx={{ ...adminCardSx, p: 2 }}>
              <PromoBanner compact disableLink banner={banner} sx={{ opacity: state === 'Active' ? 1 : 0.6 }} />
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                    <Typography variant="subtitle1" noWrap>
                      {banner.title}
                    </Typography>
                    <StatusChip status={state} />
                    {featuredId === banner.id && (
                      <Chip size="small" color="secondary" variant="soft" label="On home page" icon={<Iconify icon="solar:home-2-linear" width={14} />} />
                    )}
                  </Stack>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {fShopDate(banner.startDate)} – {fShopDate(banner.endDate)} · links to {banner.ctaLink}
                  </Typography>
                </Box>
                <Tooltip title={banner.active ? 'Deactivate' : 'Activate'}>
                  <Switch
                    checked={banner.active}
                    inputProps={{ 'aria-label': `${banner.title} active` }}
                    onChange={async () => {
                      const result = await updateBanner({ id: banner.id, active: !banner.active });
                      if (result.error) toast.error(result.error.message);
                      else toast.success(`Banner ${banner.active ? 'deactivated' : 'activated'}`);
                    }}
                  />
                </Tooltip>
                <IconButton aria-label={`Edit ${banner.title}`} color="primary" onClick={() => setEditing(banner)}>
                  <Iconify icon="solar:pen-linear" />
                </IconButton>
                <IconButton
                  aria-label={`Delete ${banner.title}`}
                  color="error"
                  onClick={() =>
                    confirm({ title: 'Delete banner?', content: `“${banner.title}” will be removed.`, successMessage: 'Banner deleted', onConfirm: () => deleteBanner(banner.id) })
                  }
                >
                  <Iconify icon="solar:trash-bin-trash-linear" />
                </IconButton>
              </Stack>
            </Card>
          );
        })}
      </Box>
    );

  return (
    <>
      <AdminPageHeader
        title="Banners"
        subtitle="Promotional banners with schedules. Choose which one the home page shows in Homepage Content."
        links={[{ name: 'Banners' }]}
        actions={
          <>
            <Button component={RouterLink} href={paths.admin.homepage} variant="outlined" color="inherit" startIcon={<Iconify icon="solar:monitor-smartphone-linear" />}>
              Homepage Content
            </Button>
            <Button variant="contained" color="primary" onClick={() => setEditing({})} startIcon={<Iconify icon="mingcute:add-line" />}>
              New Banner
            </Button>
          </>
        }
      />
      {content}
      <BannerDialog open={!!editing} banner={editing?.id ? editing : null} onClose={() => setEditing(null)} />
      {dialog}
    </>
  );
}
