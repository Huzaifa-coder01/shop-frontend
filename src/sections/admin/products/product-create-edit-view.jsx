import { useState } from 'react';

import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { useParams, useRouter } from 'src/routes/hooks';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { AdminPageHeader } from 'src/components/shop/admin';
import { EmptyState, ErrorState, LoadingState } from 'src/components/shop/common';

import { useGetProductQuery, useGetCollectionsQuery, useCreateProductMutation, useUpdateProductMutation } from 'src/store/Reducer/shop-api';

import { ProductForm } from './product-form';

// ----------------------------------------------------------------------

export function ProductCreateView() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const { data: collections = [] } = useGetCollectionsQuery();
  const [createProduct] = useCreateProductMutation();

  const handleSubmit = async (payload) => {
    setServerError('');
    const result = await createProduct(payload);
    if (result.error) {
      setServerError(result.error.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    toast.success('Product created', { description: result.data.name });
    router.push(paths.admin.products.root);
  };

  return (
    <>
      <AdminPageHeader
        title="Add Product"
        subtitle="Create a new unstitched suit for your store"
        links={[{ name: 'Products', href: paths.admin.products.root }, { name: 'Add Product' }]}
      />
      <ProductForm
        collections={collections}
        onSubmit={handleSubmit}
        onCancel={() => router.push(paths.admin.products.root)}
        submitLabel="Create Product"
        serverError={serverError}
      />
    </>
  );
}

export function ProductEditView() {
  const router = useRouter();
  const { id } = useParams();
  const [serverError, setServerError] = useState('');
  const { data: product, isLoading, isError, error, refetch } = useGetProductQuery(id);
  const { data: collections = [] } = useGetCollectionsQuery();
  const [updateProduct] = useUpdateProductMutation();

  const handleSubmit = async (payload) => {
    setServerError('');
    const result = await updateProduct({ id, ...payload });
    if (result.error) {
      setServerError(result.error.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    toast.success('Product updated', { description: result.data.name });
    router.push(paths.admin.products.root);
  };

  if (isLoading) return <LoadingState label="Loading product…" />;
  if (isError && error?.status === 404)
    return <EmptyState title="Product not found" description="It may have been deleted." actionLabel="Back to products" actionHref={paths.admin.products.root} />;
  if (isError) return <ErrorState description={error?.message} onRetry={refetch} />;

  return (
    <>
      <AdminPageHeader
        title="Edit Product"
        subtitle={`${product.name} · ${product.sku}`}
        links={[{ name: 'Products', href: paths.admin.products.root }, { name: product.name }]}
        actions={
          product.status === 'Active' && (
            <Button href={paths.shop.product(product.id)} target="_blank" rel="noopener" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:eye-bold" />}>
              View in store
            </Button>
          )
        }
      />
      {/* key resets the form if the product changes underneath */}
      <ProductForm
        key={product.updatedAt ?? product.id}
        product={product}
        collections={collections}
        onSubmit={handleSubmit}
        onCancel={() => router.push(paths.admin.products.root)}
        submitLabel="Save Changes"
        serverError={serverError}
      />
    </>
  );
}
