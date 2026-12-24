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
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { paths } from 'src/routes/paths';

import { slugify } from 'src/utils/formatters';
import { SEASONS, SUIT_TYPES, FABRIC_TYPES } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { Media, ErrorState, EmptyState, LoadingState, ImageUploader } from 'src/components/shop/common';
import { useConfirm, MoveButtons, adminCardSx, SortableList, AdminPageHeader } from 'src/components/shop/admin';

import { categoryHref, countCategoryProducts } from 'src/features/products/catalog-pages';
import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useUpdateCategoryMutation,
  useReorderCategoriesMutation,
} from 'src/store/Reducer/shop-api';

const GROUP_VALUES = { 'Suit Type': SUIT_TYPES, Fabric: FABRIC_TYPES, Season: SEASONS };

const CategorySchema = zod.object({
  name: zod.string().trim().min(2, 'Name is required'),
  slug: zod
    .string()
    .trim()
    .min(2, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers and dashes only'),
  group: zod.enum(Object.keys(GROUP_VALUES)),
  filterValue: zod.string().min(1, 'Choose which products this category shows'),
  description: zod.string().max(60, 'Keep it under 60 characters').optional(),
  image: zod.string().nullable(),
  enabled: zod.boolean(),
});

const EMPTY = { name: '', slug: '', group: 'Fabric', filterValue: '', description: '', image: null, enabled: true };

function CategoryDialog({ open, category, existingSlugs, onClose }) {
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const methods = useForm({ resolver: zodResolver(CategorySchema), defaultValues: EMPTY });
  const { reset, control, setValue, setError, handleSubmit, formState } = methods;
  const [name, group] = useWatch({ control, name: ['name', 'group'] });

  useEffect(() => {
    if (open) reset(category ? { ...EMPTY, ...category, image: category.image ?? null } : EMPTY);
  }, [open, category, reset]);

  useEffect(() => {
    if (!category && name) setValue('slug', slugify(name));
  }, [name, category, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    if (existingSlugs.includes(values.slug) && values.slug !== category?.slug) {
      setError('slug', { message: 'This slug is already used by another category' });
      return;
    }
    const result = category ? await updateCategory({ id: category.id, ...values }) : await createCategory(values);
    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success(category ? 'Category updated' : 'Category added');
    onClose();
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{category ? 'Edit category' : 'Add category'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <Field.Text name="name" label="Display name *" />
              <Field.Text name="slug" label="URL slug *" helperText="Used in the store link" />
            </Box>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <Field.Select
                name="group"
                label="Type *"
                onChange={(e) => {
                  setValue('group', e.target.value);
                  setValue('filterValue', '');
                }}
              >
                {Object.keys(GROUP_VALUES).map((g) => (
                  <MenuItem key={g} value={g}>
                    {g}
                  </MenuItem>
                ))}
              </Field.Select>
              <Field.Select name="filterValue" label="Shows products with *">
                {(GROUP_VALUES[group] ?? []).map((v) => (
                  <MenuItem key={v} value={v}>
                    {group}: {v}
                  </MenuItem>
                ))}
              </Field.Select>
            </Box>
            <Field.Text name="description" label="Tagline" placeholder="e.g. Light & breathable" />
            <Controller
              name="image"
              control={control}
              render={({ field }) => (
                <ImageUploader label="Tile image" multiple={false} value={field.value ? [field.value] : []} onChange={(list) => field.onChange(list[0] ?? null)} />
              )}
            />
            <Field.Switch name="enabled" label="Show on the store" />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" color="primary" loading={formState.isSubmitting}>
            {category ? 'Save' : 'Add category'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}

export function CategoriesView() {
  const query = useGetCategoriesQuery();
  const { data: products = [] } = useGetProductsQuery();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [reorderCategories] = useReorderCategoriesMutation();
  const { confirm, dialog } = useConfirm();
  const [editing, setEditing] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (query.data) setItems(query.data);
  }, [query.data]);

  const handleReorder = async (next) => {
    setItems(next);
    const result = await reorderCategories(next.map((c) => c.id));
    if (result.error) {
      toast.error(result.error.message);
      setItems(query.data);
    } else toast.success('Order saved', { id: 'category-order' });
  };

  const toggle = async (category) => {
    const result = await updateCategory({ id: category.id, enabled: !category.enabled });
    if (result.error) toast.error(result.error.message);
    else toast.success(`${category.name} ${category.enabled ? 'hidden from' : 'shown on'} the store`);
  };

  let content;
  if (query.isLoading) content = <LoadingState label="Loading categories…" />;
  else if (query.isError) content = <ErrorState description={query.error?.message} onRetry={query.refetch} />;
  else if (!items.length) content = <EmptyState icon="solar:widget-4-linear" title="No categories yet" actionLabel="Add category" onAction={() => setEditing({})} />;
  else
    content = (
      <SortableList
        items={items}
        onReorder={handleReorder}
        renderItem={(category, { handle, moveUp, moveDown }) => (
          <Card sx={{ ...adminCardSx, p: 1.5, opacity: category.enabled ? 1 : 0.65 }}>
            <Stack direction="row" alignItems="center" spacing={{ xs: 0.5, sm: 2 }}>
              {handle}
              <Media src={category.image} artwork={category.artwork} alt="" ratio="1 / 1" sx={{ width: { xs: 44, sm: 56 }, borderRadius: 1, flexShrink: 0 }} />
              <Box sx={{ minWidth: 0, flexGrow: 1, pl: { xs: 1, sm: 0 } }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography variant="subtitle1" noWrap sx={{ fontSize: { xs: 14, sm: 16 } }}>
                    {category.name}
                  </Typography>
                  {!category.enabled && <Chip size="small" label="Hidden" />}
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }} noWrap>
                  {countCategoryProducts(category, products)} products
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    {' '}
                    · {category.group}: {category.filterValue} · {categoryHref(category)}
                  </Box>
                </Typography>
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <MoveButtons label={category.name} onUp={moveUp} onDown={moveDown} />
              </Box>
              <Tooltip title={category.enabled ? 'Visible on store' : 'Hidden from store'}>
                <Switch checked={category.enabled} onChange={() => toggle(category)} inputProps={{ 'aria-label': `Show ${category.name} on store` }} />
              </Tooltip>
              <IconButton aria-label={`Edit ${category.name}`} onClick={() => setEditing(category)} sx={{ px: { xs: 0.5, sm: 1 } }}>
                <Iconify icon="solar:pen-linear" />
              </IconButton>
              <IconButton
                aria-label={`Delete ${category.name}`}
                color="error"
                sx={{ px: { xs: 0.5, sm: 1 } }}
                onClick={() =>
                  confirm({
                    title: `Delete “${category.name}”?`,
                    content: 'The category tile is removed from the store. Products are not deleted.',
                    successMessage: 'Category deleted',
                    onConfirm: () => deleteCategory(category.id),
                  })
                }
              >
                <Iconify icon="solar:trash-bin-trash-linear" />
              </IconButton>
            </Stack>
          </Card>
        )}
      />
    );

  return (
    <>
      <AdminPageHeader
        title="Categories"
        subtitle="Drag to change the order of category tiles on the home page"
        links={[{ name: 'Categories' }]}
        actions={
          <>
            <Button href={paths.shop.root} target="_blank" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:eye-linear" />}>
              Preview
            </Button>
            <Button variant="contained" color="primary" onClick={() => setEditing({})} startIcon={<Iconify icon="mingcute:add-line" />}>
              Add Category
            </Button>
          </>
        }
      />
      {content}
      <CategoryDialog open={!!editing} category={editing?.id ? editing : null} existingSlugs={items.map((c) => c.slug)} onClose={() => setEditing(null)} />
      {dialog}
    </>
  );
}
