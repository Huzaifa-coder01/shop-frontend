import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import { discountPercent } from 'src/utils/currency';
import { colorHex, SEASONS, SUIT_TYPES, COLOR_OPTIONS, FABRICS_BY_SEASON, PRODUCT_STATUSES } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { ProductCard } from 'src/components/shop/ecommerce';
import { ImageUploader } from 'src/components/shop/common';
import { adminCardSx } from 'src/components/shop/admin';

import { getProductStatus } from 'src/features/products/product-utils';

import { toPayload, EMPTY_PRODUCT, ProductSchema, toFormValues } from './product-schema';

const TAG_SUGGESTIONS = ['printed', 'embroidered', 'eid', 'wedding', 'formal', 'daily wear', 'festive', 'shawl', 'replica', 'block print', 'chikankari'];

function FormSection({ title, subtitle, children }) {
  return (
    <Card sx={{ ...adminCardSx, p: { xs: 2.5, md: 3 } }} component="section" aria-label={title}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
          {subtitle}
        </Typography>
      )}
      <Stack spacing={2.5} sx={{ mt: 2.5 }}>
        {children}
      </Stack>
    </Card>
  );
}

const moneyAdornment = { startAdornment: <InputAdornment position="start">PKR</InputAdornment> };

export function ProductForm({ product, collections = [], onSubmit, onCancel, submitLabel = 'Save Product', serverError }) {
  const methods = useForm({
    resolver: zodResolver(ProductSchema),
    defaultValues: product ? toFormValues(product) : EMPTY_PRODUCT,
    mode: 'onTouched',
  });
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty, errors },
  } = methods;

  const values = useWatch({ control });
  const fabricOptions = values.season ? FABRICS_BY_SEASON[values.season] : [];

  const preview = useMemo(
    () => ({
      id: product?.id ?? 'preview',
      name: values.name || 'Product name',
      subtitle: values.subtitle,
      fabricType: values.fabricType || 'Fabric',
      suitType: values.suitType || 'Suit type',
      price: values.price || 0,
      salePrice: values.salePrice > 0 ? values.salePrice : null,
      stock: values.stock ?? 0,
      lowStockThreshold: values.lowStockThreshold,
      images: values.images ?? [],
      newArrival: values.newArrival,
      bestseller: values.bestseller,
      featured: values.featured,
      artwork: product?.artwork ?? { base: colorHex(values.colors?.[0]), accent: '#F3EAD8', motif: 'floral' },
    }),
    [values, product]
  );

  const submit = handleSubmit((formValues) => onSubmit(toPayload(formValues, product)));
  const errorCount = Object.keys(errors).length;

  return (
    <Form methods={methods} onSubmit={submit}>
      {serverError && (
        <Alert severity="error" sx={{ mb: 3 }} role="alert">
          {serverError}
        </Alert>
      )}
      {errorCount > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }} role="alert">
          Please fix {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} before saving.
        </Alert>
      )}

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 360px' }, alignItems: 'start' }}>
        <Stack spacing={3}>
          <FormSection title="Basic information">
            <Field.Text name="name" label="Product name *" placeholder="e.g. Sapphire Inspired Lawn 3 Piece" />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <Field.Text name="subtitle" label="Design name" placeholder="e.g. Floral Romance" />
              <Field.Text name="sku" label="SKU *" placeholder="NIC-024" inputProps={{ style: { textTransform: 'uppercase' } }} />
            </Box>
            <Field.Text
              name="shortDescription"
              label="Short description"
              multiline
              minRows={2}
              helperText={`${values.shortDescription?.length ?? 0}/160 · shown under the price`}
            />
            <Field.Text name="description" label="Full description" multiline minRows={5} />
          </FormSection>

          <FormSection title="Images" subtitle="The first image is the cover. Add 2+ images to show a second look on hover.">
            <Controller
              name="images"
              control={control}
              render={({ field }) => (
                <ImageUploader label="Product images" value={field.value} onChange={field.onChange} maxFiles={6} helperText="Tip: portrait photos (3:4) look best." />
              )}
            />
          </FormSection>

          <FormSection title="Classification">
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
              <Field.Select
                name="season"
                label="Season *"
                onChange={(event) => {
                  methods.setValue('season', event.target.value, { shouldValidate: true, shouldDirty: true });
                  if (!FABRICS_BY_SEASON[event.target.value].includes(methods.getValues('fabricType'))) methods.setValue('fabricType', '');
                }}
              >
                {SEASONS.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Field.Select>
              <Field.Select name="suitType" label="Suit type *">
                {SUIT_TYPES.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Field.Select>
              <Field.Select name="fabricType" label="Fabric type *" disabled={!values.season} helperText={!values.season ? 'Choose a season first' : undefined}>
                {fabricOptions.map((f) => (
                  <MenuItem key={f} value={f}>
                    {f}
                  </MenuItem>
                ))}
              </Field.Select>
            </Box>

            <Controller
              name="colors"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <Autocomplete
                  multiple
                  options={COLOR_OPTIONS.map((c) => c.name)}
                  value={field.value}
                  onChange={(_, value) => field.onChange(value)}
                  onBlur={field.onBlur}
                  renderOption={({ key, ...props }, option) => (
                    <li key={option} {...props}>
                      <Box sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: colorHex(option), mr: 1.5, border: '1px solid rgba(0,0,0,0.1)' }} />
                      {option}
                    </li>
                  )}
                  renderTags={(selected, getTagProps) =>
                    selected.map((option, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={option}
                        size="small"
                        label={index === 0 ? `${option} (main)` : option}
                        avatar={<Box component="span" sx={{ bgcolor: `${colorHex(option)} !important`, borderRadius: '50%' }} />}
                      />
                    ))
                  }
                  renderInput={(params) => <TextField {...params} label="Colours *" error={!!error} helperText={error?.message ?? 'The first colour is the main colour'} />}
                />
              )}
            />

            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  multiple
                  freeSolo
                  options={TAG_SUGGESTIONS}
                  value={field.value}
                  onChange={(_, value) => field.onChange(value.map((v) => v.trim().toLowerCase()).filter(Boolean))}
                  renderTags={(selected, getTagProps) => selected.map((option, index) => <Chip {...getTagProps({ index })} key={option} size="small" label={option} />)}
                  renderInput={(params) => <TextField {...params} label="Tags" helperText="Press Enter to add a tag. Tags improve search." />}
                />
              )}
            />
          </FormSection>

          <FormSection title="Product details" subtitle="Shown in the tabs on the product page. One item per line.">
            <Field.Text
              name="whatsIncluded"
              label="What’s included"
              multiline
              minRows={3}
              placeholder={'Shirt: 2.5 meters printed lawn\nDupatta: 2.5 meters chiffon\nTrouser: 2.25 meters dyed cotton'}
              helperText="Leave empty to generate from the suit type"
            />
            <Field.Text name="fabricDetails" label="Fabric details" multiline minRows={2} />
            <Field.Text name="careInstructions" label="Care instructions" multiline minRows={3} placeholder={'Hand wash in cold water\nDry in shade'} />
          </FormSection>
        </Stack>

        <Stack spacing={3} sx={{ position: { lg: 'sticky' }, top: { lg: 88 } }}>
          <FormSection title="Status & visibility">
            <Field.Select name="status" label="Status" helperText={values.status === 'Draft' ? 'Hidden from the store until published' : 'Visible to shoppers'}>
              {PRODUCT_STATUSES.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </Field.Select>
            <Stack spacing={0.5}>
              <Field.Switch name="featured" label="Featured product" />
              <Field.Switch name="newArrival" label="Show in New Arrivals" />
              <Field.Switch name="bestseller" label="Bestseller badge" />
            </Stack>
            <Field.Select name="collection" label="Main collection">
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {collections.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
            </Field.Select>
          </FormSection>

          <FormSection title="Pricing & inventory">
            <Field.Text name="price" label="Price *" type="number" InputProps={moneyAdornment} inputProps={{ min: 0, step: 50 }} />
            <Field.Text
              name="salePrice"
              label="Sale price"
              type="number"
              InputProps={moneyAdornment}
              inputProps={{ min: 0, step: 50 }}
              helperText={
                values.salePrice > 0 && values.price > values.salePrice
                  ? `${discountPercent(values.price, values.salePrice)}% off — shows a Sale badge`
                  : 'Leave empty for no discount'
              }
            />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: '1fr 1fr' }}>
              <Field.Text name="stock" label="Stock *" type="number" inputProps={{ min: 0 }} />
              <Field.Text name="lowStockThreshold" label="Low stock alert" type="number" inputProps={{ min: 0 }} />
            </Box>
          </FormSection>

          <Card sx={{ ...adminCardSx, p: 2.5 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
              <Typography variant="subtitle2">Store preview</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {getProductStatus({ ...preview, status: values.status })}
              </Typography>
            </Stack>
            <Box sx={{ maxWidth: 240, mx: 'auto', pointerEvents: 'none' }} aria-hidden>
              <ProductCard product={preview} hideActions />
            </Box>
          </Card>
        </Stack>
      </Box>

      <Box
        sx={{
          position: 'sticky',
          bottom: 0,
          zIndex: 5,
          mt: 3,
          mx: { xs: -2, sm: -3, lg: -4 },
          px: { xs: 2, sm: 3, lg: 4 },
          py: 1.5,
          bgcolor: 'background.paper',
          borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`,
        }}
      >
        <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={1.5}>
          {isDirty && (
            <Typography variant="caption" sx={{ color: 'warning.dark', mr: 'auto', display: { xs: 'none', sm: 'block' } }}>
              <Iconify icon="solar:danger-circle-bold" width={14} sx={{ mr: 0.5, verticalAlign: 'middle' }} />
              Unsaved changes
            </Typography>
          )}
          <Button color="inherit" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting} startIcon={<Iconify icon="solar:diskette-linear" />}>
            {submitLabel}
          </LoadingButton>
        </Stack>
      </Box>
    </Form>
  );
}
