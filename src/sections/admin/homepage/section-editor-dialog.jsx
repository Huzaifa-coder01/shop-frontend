import { z as zod } from 'zod';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller, useFieldArray } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from '@mui/material/Autocomplete';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { ImageUploader } from 'src/components/shop/common';

import { STORE_NAV } from 'src/layouts/store/nav-config';
import { useUpdateHomepageSectionMutation } from 'src/store/Reducer/shop-api';
import { HOMEPAGE_SECTION_TYPES } from 'src/features/homepage/section-types';

import { SECTION_FIELDS } from './section-fields';

const LINK_OPTIONS = [...new Set([...STORE_NAV.map((n) => n.href), '/cart', '/wishlist', '/track-order'])];

const TRUST_ICONS = [
  'solar:medal-ribbons-star-bold-duotone',
  'solar:hand-money-bold-duotone',
  'solar:delivery-bold-duotone',
  'solar:cart-check-bold-duotone',
  'solar:shield-keyhole-bold-duotone',
  'solar:restart-bold-duotone',
  'solar:chat-round-like-bold-duotone',
  'solar:gift-bold-duotone',
];

function buildSchema(fields) {
  const shape = { title: zod.string().trim().min(2, 'Section name is required') };
  fields.forEach((field) => {
    const message = `${field.label} is required`;
    switch (field.kind) {
      case 'switch':
        shape[field.name] = zod.boolean();
        break;
      case 'number':
        shape[field.name] = zod
          .number()
          .min(field.min ?? 0, `Minimum ${field.min}`)
          .max(field.max ?? 100, `Maximum ${field.max}`);
        break;
      case 'image':
        shape[field.name] = zod.string().nullable();
        break;
      case 'lines':
        shape[field.name] = field.required ? zod.string().refine((v) => v.trim().length > 0, message) : zod.string();
        break;
      case 'badges':
        shape[field.name] = zod.array(zod.object({ icon: zod.string(), title: zod.string().trim().min(2, 'Title required'), text: zod.string() })).min(1, 'Add at least one badge');
        break;
      default:
        shape[field.name] = field.required ? zod.string().trim().min(1, message) : zod.string().optional();
    }
  });
  return zod.object(shape);
}

const toForm = (section, fields) => {
  const values = { title: section.title };
  fields.forEach((f) => {
    const v = section.content?.[f.name];
    if (f.kind === 'lines') values[f.name] = (v ?? []).join('\n');
    else if (f.kind === 'switch') values[f.name] = !!v;
    else if (f.kind === 'number') values[f.name] = v ?? f.min ?? 0;
    else if (f.kind === 'image') values[f.name] = v ?? null;
    else if (f.kind === 'badges') values[f.name] = v ?? [];
    else values[f.name] = v ?? '';
  });
  return values;
};

const toContent = (values, fields) =>
  Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.kind === 'lines'
        ? values[f.name]
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
        : values[f.name],
    ])
  );

function BadgesField({ control }) {
  const { fields, append, remove, move } = useFieldArray({ control, name: 'badges' });

  return (
    <Stack spacing={1.5}>
      {fields.map((badge, index) => (
        <Stack
          key={badge.id}
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          alignItems={{ sm: 'flex-start' }}
          sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral' }}
        >
          <Controller
            name={`badges.${index}.icon`}
            control={control}
            render={({ field }) => (
              <TextField select size="small" label="Icon" value={field.value} onChange={field.onChange} sx={{ width: { sm: 90 }, flexShrink: 0 }}>
                {TRUST_ICONS.map((icon) => (
                  <MenuItem key={icon} value={icon} aria-label={icon.split(':')[1]}>
                    <Iconify icon={icon} sx={{ color: 'primary.main' }} />
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
          <Field.Text size="small" name={`badges.${index}.title`} label="Title" />
          <Field.Text size="small" name={`badges.${index}.text`} label="Description" />
          <Stack direction="row" sx={{ flexShrink: 0 }}>
            <IconButton size="small" aria-label="Move badge up" disabled={index === 0} onClick={() => move(index, index - 1)}>
              <Iconify icon="eva:arrow-ios-upward-fill" />
            </IconButton>
            <IconButton size="small" aria-label="Remove badge" color="error" onClick={() => remove(index)}>
              <Iconify icon="solar:trash-bin-trash-linear" />
            </IconButton>
          </Stack>
        </Stack>
      ))}
      <Button
        size="small"
        color="primary"
        disabled={fields.length >= 6}
        onClick={() => append({ icon: TRUST_ICONS[0], title: '', text: '' })}
        startIcon={<Iconify icon="mingcute:add-line" />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Add badge
      </Button>
    </Stack>
  );
}

export function SectionEditorDialog({ section, collections = [], banners = [], onClose }) {
  const [updateSection] = useUpdateHomepageSectionMutation();
  const fields = useMemo(() => (section ? SECTION_FIELDS[section.type] ?? [] : []), [section]);
  const schema = useMemo(() => buildSchema(fields), [fields]);
  const methods = useForm({ resolver: zodResolver(schema) });
  const { reset, control, handleSubmit, formState } = methods;

  useEffect(() => {
    if (section) reset(toForm(section, fields));
  }, [section, fields, reset]);

  const resolveOptions = (options) => {
    if (options === 'collections') return collections.map((c) => ({ value: c.id, label: `${c.name}${c.active ? '' : ' (inactive)'}` }));
    if (options === 'banners') return banners.map((b) => ({ value: b.id, label: `${b.title}${b.active ? '' : ' (inactive)'}` }));
    return options;
  };

  const onSubmit = handleSubmit(async (values) => {
    const result = await updateSection({ id: section.id, title: values.title, content: toContent(values, fields) });
    if (result.error) toast.error(result.error.message);
    else {
      toast.success(`${values.title} updated`);
      onClose();
    }
  });

  const renderField = (field) => {
    const common = { name: field.name, label: `${field.label}${field.required ? ' *' : ''}`, helperText: field.helperText };
    switch (field.kind) {
      case 'multiline':
        return <Field.Text {...common} multiline minRows={3} />;
      case 'lines':
        return <Field.Text {...common} multiline minRows={3} />;
      case 'switch':
        return <Field.Switch name={field.name} label={field.label} />;
      case 'number':
        return <Field.Text {...common} type="number" inputProps={{ min: field.min, max: field.max }} />;
      case 'select':
        return (
          <Field.Select {...common}>
            {resolveOptions(field.options).map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </Field.Select>
        );
      case 'link':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: f, fieldState: { error } }) => (
              <Autocomplete
                freeSolo
                options={LINK_OPTIONS}
                value={f.value ?? ''}
                onChange={(_, v) => f.onChange(v ?? '')}
                onInputChange={(_, v) => f.onChange(v)}
                renderInput={(params) => (
                  <TextField {...params} label={common.label} error={!!error} helperText={error?.message ?? 'Pick a store page or type a path like /lawn'} />
                )}
              />
            )}
          />
        );
      case 'image':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: f }) => (
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  {field.label}
                </Typography>
                <ImageUploader
                  label={field.label}
                  multiple={false}
                  value={f.value ? [f.value] : []}
                  onChange={(list) => f.onChange(list[0] ?? null)}
                  maxDimension={1400}
                  helperText={field.helperText}
                />
              </Box>
            )}
          />
        );
      case 'badges':
        return <BadgesField control={control} />;
      default:
        return <Field.Text {...common} />;
    }
  };

  const meta = section ? HOMEPAGE_SECTION_TYPES[section.type] : null;

  return (
    <Dialog open={!!section} onClose={onClose} fullWidth maxWidth="md" scroll="paper">
      {section && (
        <Form methods={methods} onSubmit={onSubmit}>
          <DialogTitle>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Iconify icon={meta?.icon} width={28} sx={{ color: 'primary.main' }} />
              <Box>
                <Typography variant="h6" component="span" sx={{ display: 'block' }}>
                  Edit {section.title}
                </Typography>
                {meta?.label !== section.title && (
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {meta?.label}
                  </Typography>
                )}
              </Box>
            </Stack>
          </DialogTitle>
          <DialogContent dividers>
            <Box
              sx={{
                display: 'grid',
                gap: 2.5,
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                '& > *': { gridColumn: { sm: 'span 2' } },
                '& > .half': { gridColumn: { sm: 'span 1' } },
              }}
            >
              <Field.Text name="title" label="Section name (admin only) *" />
              {fields.map((field) => (
                <Box key={field.name} className={field.half ? 'half' : undefined}>
                  {renderField(field)}
                </Box>
              ))}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button variant="outlined" color="inherit" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" color="primary" loading={formState.isSubmitting}>
              Save section
            </LoadingButton>
          </DialogActions>
        </Form>
      )}
    </Dialog>
  );
}
