import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useDebounce } from 'src/hooks/use-debounce';

import { exportToCsv } from 'src/utils/export-csv';
import { SEASONS, SUIT_TYPES, FABRIC_TYPES, PRODUCT_DISPLAY_STATUSES } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { StatusChip, PriceDisplay, ProductMedia } from 'src/components/shop/common';
import { DataTable, RowActions, useConfirm, StatusTabs, TableToolbar, AdminPageHeader } from 'src/components/shop/admin';

import { matchesSearch } from 'src/features/products/filter-utils';
import { getProductStatus } from 'src/features/products/product-utils';
import { useGetProductsQuery, useUpdateProductMutation, useDeleteProductsMutation, useDuplicateProductMutation, useBulkUpdateProductsMutation } from 'src/store/Reducer/shop-api';

const ALL = 'all';

export function ProductListView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { confirm, dialog } = useConfirm();

  const [status, setStatus] = useState(searchParams.get('status') ?? ALL);
  const [search, setSearch] = useState('');
  const [season, setSeason] = useState(ALL);
  const [suitType, setSuitType] = useState(ALL);
  const [fabric, setFabric] = useState(ALL);
  const debouncedSearch = useDebounce(search, 250);

  const query = useGetProductsQuery({ includeDrafts: true });
  const [updateProduct] = useUpdateProductMutation();
  const [bulkUpdate] = useBulkUpdateProductsMutation();
  const [deleteProducts] = useDeleteProductsMutation();
  const [duplicateProduct] = useDuplicateProductMutation();

  const products = useMemo(() => (query.data ?? []).map((p) => ({ ...p, displayStatus: getProductStatus(p) })), [query.data]);

  const baseFiltered = useMemo(
    () =>
      products.filter(
        (p) =>
          (season === ALL || p.season === season) &&
          (suitType === ALL || p.suitType === suitType) &&
          (fabric === ALL || p.fabricType === fabric) &&
          matchesSearch(p, debouncedSearch.trim())
      ),
    [products, season, suitType, fabric, debouncedSearch]
  );

  const rows = useMemo(() => (status === ALL ? baseFiltered : baseFiltered.filter((p) => p.displayStatus === status)), [baseFiltered, status]);

  const tabs = [ALL, ...PRODUCT_DISPLAY_STATUSES].map((value) => ({
    value,
    label: value === ALL ? 'All' : value,
    count: value === ALL ? baseFiltered.length : baseFiltered.filter((p) => p.displayStatus === value).length,
  }));

  const canReset = !!search || season !== ALL || suitType !== ALL || fabric !== ALL;
  const resetFilters = () => {
    setSearch('');
    setSeason(ALL);
    setSuitType(ALL);
    setFabric(ALL);
  };

  const notify = (result, message) => (result.error ? toast.error(result.error.message) : toast.success(message));

  const handleDelete = (ids, clear) =>
    confirm({
      title: ids.length > 1 ? `Delete ${ids.length} products?` : 'Delete product?',
      content: 'This permanently removes the product from your store and collections. Existing orders are not affected.',
      successMessage: ids.length > 1 ? `${ids.length} products deleted` : 'Product deleted',
      onConfirm: async () => {
        const result = await deleteProducts(ids);
        if (!result.error) clear?.();
        return result;
      },
    });

  const handleBulk = async (ids, patch, message, clear) => {
    notify(await bulkUpdate({ ids, patch }), message);
    clear();
  };

  const handleDuplicate = async (product) => {
    const result = await duplicateProduct(product.id);
    notify(result, `Duplicated as draft: ${result.data?.name}`);
  };

  const handleExport = () =>
    exportToCsv(
      `products-${new Date().toISOString().slice(0, 10)}`,
      [
        { label: 'SKU', value: (p) => p.sku },
        { label: 'Name', value: (p) => p.name },
        { label: 'Season', value: (p) => p.season },
        { label: 'Suit Type', value: (p) => p.suitType },
        { label: 'Fabric', value: (p) => p.fabricType },
        { label: 'Price', value: (p) => p.price },
        { label: 'Sale Price', value: (p) => p.salePrice ?? '' },
        { label: 'Stock', value: (p) => p.stock },
        { label: 'Status', value: (p) => p.displayStatus },
        { label: 'Featured', value: (p) => (p.featured ? 'Yes' : 'No') },
      ],
      rows
    );

  const actionsFor = (product) => [
    { label: 'Edit', icon: 'solar:pen-linear', href: paths.admin.products.edit(product.id) },
    { label: 'Duplicate', icon: 'solar:copy-linear', onClick: () => handleDuplicate(product) },
    { label: 'View in store', icon: 'solar:eye-linear', href: paths.shop.product(product.id), target: '_blank', hidden: product.status !== 'Active' },
    { label: 'Delete', icon: 'solar:trash-bin-trash-linear', color: 'error', onClick: () => handleDelete([product.id]) },
  ];

  const featuredSwitch = (product) => (
    <Tooltip title={product.featured ? 'Remove from featured' : 'Show in featured products'}>
      <Switch
        size="small"
        checked={!!product.featured}
        onClick={(e) => e.stopPropagation()}
        onChange={async (e) => notify(await updateProduct({ id: product.id, featured: e.target.checked }), e.target.checked ? 'Marked as featured' : 'Removed from featured')}
        inputProps={{ 'aria-label': `Featured: ${product.name}` }}
      />
    </Tooltip>
  );

  const productCell = (p) => (
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
      <ProductMedia product={p} ratio="3 / 4" sx={{ width: 44, borderRadius: 1, flexShrink: 0 }} />
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap sx={{ maxWidth: 260 }}>
          {p.name}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
          {p.subtitle}
        </Typography>
      </Box>
    </Stack>
  );

  const columns = [
    { id: 'name', label: 'Product', minWidth: 260, render: productCell },
    { id: 'sku', label: 'SKU' },
    {
      id: 'fabricType',
      label: 'Fabric',
      render: (p) => (
        <>
          <Typography variant="body2" noWrap>
            {p.fabricType}
          </Typography>
          <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }} noWrap>
            {p.season}, {p.suitType}
          </Typography>
        </>
      ),
    },
    { id: 'price', label: 'Price', sortValue: (p) => p.salePrice ?? p.price, render: (p) => <PriceDisplay price={p.price} salePrice={p.salePrice} size="small" /> },
    {
      id: 'stock',
      label: 'Stock',
      align: 'center',
      render: (p) => (
        <Typography variant="subtitle2" sx={{ color: p.stock <= 0 ? 'error.main' : p.displayStatus === 'Low Stock' ? 'warning.dark' : 'text.primary' }}>
          {p.stock}
        </Typography>
      ),
    },
    { id: 'displayStatus', label: 'Status', render: (p) => <StatusChip status={p.displayStatus} /> },
    { id: 'featured', label: 'Featured', align: 'center', sortValue: (p) => Number(p.featured), render: featuredSwitch },
    { id: 'actions', label: '', sortable: false, align: 'right', render: (p) => <RowActions label={`Actions for ${p.name}`} actions={actionsFor(p)} /> },
  ];

  return (
    <>
      <AdminPageHeader
        title="Products"
        subtitle={`${products.length} products in your catalogue`}
        links={[{ name: 'Products' }]}
        actions={
          <>
            <Button variant="outlined" color="inherit" onClick={handleExport} disabled={!rows.length} startIcon={<Iconify icon="solar:export-linear" />}>
              Export
            </Button>
            <Button variant="contained" color="primary" onClick={() => router.push(paths.admin.products.new)} startIcon={<Iconify icon="mingcute:add-line" />}>
              Add Product
            </Button>
          </>
        }
      />

      <DataTable
        ariaLabel="Products"
        columns={columns}
        rows={rows}
        loading={query.isLoading}
        error={query.error}
        onRetry={query.refetch}
        selectable
        resetKey={`${status}|${debouncedSearch}|${season}|${suitType}|${fabric}`}
        defaultOrderBy="name"
        onRowClick={(p) => router.push(paths.admin.products.edit(p.id))}
        emptyTitle={canReset || status !== ALL ? 'No products match your filters' : 'No products yet'}
        emptyAction={canReset ? { actionLabel: 'Clear filters', onAction: resetFilters } : { actionLabel: 'Add your first product', actionHref: paths.admin.products.new }}
        toolbar={
          <>
            <StatusTabs value={status} onChange={setStatus} options={tabs} />
            <TableToolbar
              search={search}
              onSearch={setSearch}
              searchPlaceholder="Search by name, SKU, colour…"
              canReset={canReset}
              onReset={resetFilters}
              filters={[
                { id: 'season', label: 'Season', value: season, onChange: setSeason, options: SEASONS, minWidth: 130 },
                { id: 'suit', label: 'Suit Type', value: suitType, onChange: setSuitType, options: SUIT_TYPES, minWidth: 130 },
                { id: 'fabric', label: 'Fabric', value: fabric, onChange: setFabric, options: FABRIC_TYPES, minWidth: 160 },
              ]}
            />
          </>
        }
        bulkActions={(ids, clear) => (
          <Stack direction="row" spacing={0.5}>
            <Tooltip title="Publish">
              <Button
                size="small"
                color="primary"
                onClick={() => handleBulk(ids, { status: 'Active' }, `${ids.length} products published`, clear)}
                startIcon={<Iconify icon="solar:check-circle-bold" />}
              >
                Publish
              </Button>
            </Tooltip>
            <Button
              size="small"
              color="inherit"
              onClick={() => handleBulk(ids, { status: 'Draft' }, `${ids.length} products moved to draft`, clear)}
              startIcon={<Iconify icon="solar:pen-linear" />}
            >
              Draft
            </Button>
            <Button
              size="small"
              color="inherit"
              onClick={() => handleBulk(ids, { featured: true }, `${ids.length} products featured`, clear)}
              startIcon={<Iconify icon="solar:star-bold" />}
            >
              Feature
            </Button>
            <Button size="small" color="error" onClick={() => handleDelete(ids, clear)} startIcon={<Iconify icon="solar:trash-bin-trash-linear" />}>
              Delete
            </Button>
          </Stack>
        )}
        renderMobileRow={(p, { selected, onSelect }) => (
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Checkbox checked={selected} onClick={(e) => e.stopPropagation()} onChange={onSelect} inputProps={{ 'aria-label': `Select ${p.name}` }} sx={{ ml: -1 }} />
            <ProductMedia product={p} ratio="3 / 4" sx={{ width: 52, borderRadius: 1, flexShrink: 0 }} />
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="subtitle2" noWrap>
                {p.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }} noWrap>
                {p.sku} · {p.fabricType} · Stock {p.stock}
              </Typography>
              <PriceDisplay price={p.price} salePrice={p.salePrice} size="small" sx={{ mt: 0.25, flexWrap: 'nowrap' }} />
              <Box sx={{ mt: 0.75 }}>
                <StatusChip status={p.displayStatus} />
              </Box>
            </Box>
            <Box onClick={(e) => e.stopPropagation()}>
              <RowActions label={`Actions for ${p.name}`} actions={actionsFor(p)} />
            </Box>
          </Stack>
        )}
      />

      {dialog}
    </>
  );
}
