import { z as zod } from 'zod';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AvatarGroup from '@mui/material/AvatarGroup';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from '@mui/material/Autocomplete';

import { fPKR } from 'src/utils/currency';
import { slugify } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { Media, ErrorState, EmptyState, LoadingState, ProductMedia, ImageUploader } from 'src/components/shop/common';
import { useConfirm, MoveButtons, adminCardSx, SortableList, AdminPageHeader } from 'src/components/shop/admin';

import { getEffectivePrice } from 'src/features/products/product-utils';
import {
  useGetProductsQuery,
  useGetCollectionsQuery,
  useCreateCollectionMutation,
  useDeleteCollectionMutation,
  useUpdateCollectionMutation,
  useReorderCollectionsMutation,
} from 'src/store/Reducer/shop-api';

const CollectionSchema = zod.object({
  name: zod.string().trim().min(2, 'Collection name is required'),
  slug: zod
    .string()
    .trim()
    .min(2, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers and dashes only'),
  description: zod.string().max(200, 'Keep it under 200 characters').optional(),
  coverImage: zod.string().nullable(),
  productIds: zod.array(zod.union([zod.string(), zod.number()])),
  active: zod.boolean(),
});

const EMPTY = { name: '', slug: '', description: '', coverImage: null, productIds: [], active: true };

function CollectionDrawer({ open, collection, products, onClose }) {
  const [createCollection] = useCreateCollectionMutation();
  const [updateCollection] = useUpdateCollectionMutation();
  const methods = useForm({ resolver: zodResolver(CollectionSchema), defaultValues: EMPTY });
  const { reset, control, setValue, handleSubmit, formState } = methods;
  const [name, productIds] = useWatch({ control, name: ['name', 'productIds'] });

  const productMap = useMemo(() => new Map(products.map((p) => [String(p.id), p])), [products]);
  const selectedProducts = (productIds ?? []).map((id) => productMap.get(String(id))).filter(Boolean);

  useEffect(() => {
    if (open) reset(collection ? { ...EMPTY, ...collection, coverImage: collection.coverImage ?? null } : EMPTY);
  }, [open, collection, reset]);

  useEffect(() => {
    if (!collection && name) setValue('slug', slugify(name));
  }, [name, collection, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    const result = collection
      ? await updateCollection({ id: collection.id, ...values })
      : await createCollection({ ...values, artwork: { base: '#E3EFEA', accent: '#12493B', motif: 'damask' } });
    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success(collection ? 'Collection saved' : 'Collection created');
    onClose();
  });

  const setIds = (list) =>
    setValue(
      'productIds',
      list.map((p) => p.id),
      { shouldDirty: true }
    );

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: 560, maxWidth: '100vw' } }}>
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack sx={{ height: '100vh' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2 }}>
            <Typography variant="h6">{collection ? 'Edit collection' : 'New collection'}</Typography>
            <IconButton onClick={onClose} aria-label="Close">
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Stack>
          <Divider />

          <Stack spacing={2.5} sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
            <Field.Text name="name" label="Collection name *" />
            <Field.Text name="slug" label="Slug *" />
            <Field.Text name="description" label="Description" multiline minRows={3} />
            <Controller
              name="coverImage"
              control={control}
              render={({ field }) => (
                <ImageUploader
                  label="Cover image"
                  multiple={false}
                  value={field.value ? [field.value] : []}
                  onChange={(list) => field.onChange(list[0] ?? null)}
                  maxDimension={1200}
                />
              )}
            />

            <Autocomplete
              multiple
              disableCloseOnSelect
              options={products}
              value={selectedProducts}
              onChange={(_, list) => setIds(list)}
              isOptionEqualToValue={(a, b) => String(a.id) === String(b.id)}
              getOptionLabel={(p) => `${p.name} (${p.sku})`}
              renderTags={() => null}
              renderOption={({ key, ...props }, p) => (
                <li key={p.id} {...props}>
                  <ProductMedia product={p} ratio="1 / 1" sx={{ width: 32, borderRadius: 0.75, mr: 1.5, flexShrink: 0 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" noWrap>
                      {p.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {p.sku} · {fPKR(getEffectivePrice(p))}
                      {p.status !== 'Active' && ' · Draft'}
                    </Typography>
                  </Box>
                </li>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Add products" placeholder="Search products" helperText="Products appear in this order on the store — drag to rearrange" />
              )}
            />

            {selectedProducts.length ? (
              <SortableList
                spacing={1}
                items={selectedProducts}
                onReorder={setIds}
                renderItem={(p, { handle }) => (
                  <Stack direction="row" alignItems="center" spacing={1.5} sx={{ p: 1, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
                    {handle}
                    <ProductMedia product={p} ratio="1 / 1" sx={{ width: 40, borderRadius: 1, flexShrink: 0 }} />
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Typography variant="subtitle2" noWrap>
                        {p.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {p.sku} · Stock {p.stock}
                      </Typography>
                    </Box>
                    <IconButton size="small" aria-label={`Remove ${p.name}`} onClick={() => setIds(selectedProducts.filter((x) => x.id !== p.id))}>
                      <Iconify icon="mingcute:close-line" width={18} />
                    </IconButton>
                  </Stack>
                )}
              />
            ) : (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                No products yet.
              </Typography>
            )}

            <Field.Switch name="active" label="Active (visible on the store)" />
          </Stack>

          <Divider />
          <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ p: 2 }}>
            <Button variant="outlined" color="inherit" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" color="primary" loading={formState.isSubmitting}>
              {collection ? 'Save collection' : 'Create collection'}
            </LoadingButton>
          </Stack>
        </Stack>
      </Form>
    </Drawer>
  );
}

export function CollectionsView() {
  const query = useGetCollectionsQuery();
  const { data: products = [] } = useGetProductsQuery({ includeDrafts: true });
  const [updateCollection] = useUpdateCollectionMutation();
  const [deleteCollection] = useDeleteCollectionMutation();
  const [reorderCollections] = useReorderCollectionsMutation();
  const { confirm, dialog } = useConfirm();
  const [editing, setEditing] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (query.data) setItems(query.data);
  }, [query.data]);

  const productMap = useMemo(() => new Map(products.map((p) => [String(p.id), p])), [products]);

  const handleReorder = async (next) => {
    setItems(next);
    const result = await reorderCollections(next.map((c) => c.id));
    if (result.error) {
      toast.error(result.error.message);
      setItems(query.data);
    } else toast.success('Display order saved', { id: 'collection-order' });
  };

  let content;
  if (query.isLoading) content = <LoadingState label="Loading collections…" />;
  else if (query.isError) content = <ErrorState description={query.error?.message} onRetry={query.refetch} />;
  else if (!items.length) content = <EmptyState icon="solar:bookmark-square-linear" title="No collections yet" actionLabel="Create collection" onAction={() => setEditing({})} />;
  else
    content = (
      <SortableList
        items={items}
        onReorder={handleReorder}
        renderItem={(collection, { handle, moveUp, moveDown }) => {
          const colProducts = collection.productIds.map((id) => productMap.get(String(id))).filter(Boolean);
          return (
            <Card sx={{ ...adminCardSx, p: 1.5, opacity: collection.active ? 1 : 0.65 }}>
              <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}>
                {handle}
                <Media src={collection.coverImage} artwork={collection.artwork} alt="" ratio="4 / 3" sx={{ width: { xs: 64, sm: 96 }, borderRadius: 1, flexShrink: 0 }} />
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="subtitle1" noWrap>
                      {collection.name}
                    </Typography>
                    {!collection.active && <Chip size="small" label="Inactive" />}
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'text.secondary', display: { xs: 'none', md: 'block' } }} noWrap>
                    {collection.description}
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
                    <AvatarGroup max={5} sx={{ '& .MuiAvatar-root': { width: 24, height: 24, fontSize: 11 } }}>
                      {colProducts.map((p) => (
                        <Avatar key={p.id} alt={p.name} src={p.images?.[0]} sx={{ bgcolor: p.artwork?.base }} />
                      ))}
                    </AvatarGroup>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {colProducts.length} products
                    </Typography>
                  </Stack>
                </Box>
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  <MoveButtons label={collection.name} onUp={moveUp} onDown={moveDown} />
                </Box>
                <Tooltip title={collection.active ? 'Active' : 'Inactive'}>
                  <Switch
                    checked={collection.active}
                    inputProps={{ 'aria-label': `${collection.name} active` }}
                    onChange={async () => {
                      const result = await updateCollection({ id: collection.id, active: !collection.active });
                      if (result.error) toast.error(result.error.message);
                      else toast.success(`${collection.name} ${collection.active ? 'deactivated' : 'activated'}`);
                    }}
                  />
                </Tooltip>
                <IconButton aria-label={`Edit ${collection.name}`} onClick={() => setEditing(collection)}>
                  <Iconify icon="solar:pen-linear" />
                </IconButton>
                <IconButton
                  color="error"
                  aria-label={`Delete ${collection.name}`}
                  onClick={() =>
                    confirm({
                      title: `Delete “${collection.name}”?`,
                      content: 'Home page sections using this collection will be hidden. Products are not deleted.',
                      successMessage: 'Collection deleted',
                      onConfirm: () => deleteCollection(collection.id),
                    })
                  }
                >
                  <Iconify icon="solar:trash-bin-trash-linear" />
                </IconButton>
              </Stack>
            </Card>
          );
        }}
      />
    );

  return (
    <>
      <AdminPageHeader
        title="Collections"
        subtitle="Curate product groups for the home page and seasonal campaigns"
        links={[{ name: 'Collections' }]}
        actions={
          <Button variant="contained" color="primary" onClick={() => setEditing({})} startIcon={<Iconify icon="mingcute:add-line" />}>
            New Collection
          </Button>
        }
      />
      {content}
      <CollectionDrawer open={!!editing} collection={editing?.id ? editing : null} products={products} onClose={() => setEditing(null)} />
      {dialog}
    </>
  );
}
