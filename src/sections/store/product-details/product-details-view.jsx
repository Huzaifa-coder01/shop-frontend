import { useRef, useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';

import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';

import { EmptyState, ErrorState, SectionHeading, ShopBreadcrumbs } from 'src/components/shop/common';
import { ProductGrid } from 'src/components/shop/ecommerce';

import { STICKY_TOP } from 'src/layouts/store/config-layout';
import { getCatalogPage } from 'src/features/products/catalog-pages';
import { trackProductView, selectRecentlyViewed } from 'src/store/slices/browsing-slice';
import { useGetProductQuery, useGetReviewsQuery, useGetProductsQuery, useGetSettingsQuery } from 'src/store/Reducer/shop-api';

import { ProductGallery } from './product-gallery';
import { ProductSummary } from './product-summary';
import { ProductInfoTabs } from './product-info-tabs';

const FABRIC_SLUG = { Lawn: 'lawn', Cotton: 'cotton', 'Chiffon Dupatta': 'chiffon-dupattas', Replica: 'replica', Khaddar: 'khaddar', Linen: 'linen', Reshmi: 'reshmi' };

function DetailsSkeleton() {
  return (
    <Box aria-busy aria-label="Loading product" sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
      <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 5', height: 'auto', borderRadius: 1 }} />
      <Box>
        <Skeleton height={60} width="80%" />
        <Skeleton height={30} width="40%" />
        <Skeleton height={48} width="30%" sx={{ mt: 2 }} />
        <Skeleton variant="rectangular" height={160} sx={{ mt: 3, borderRadius: 2 }} />
      </Box>
    </Box>
  );
}

export function ProductDetailsView() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const recentIds = useSelector(selectRecentlyViewed);
  const tabsRef = useRef(null);
  const [tab, setTab] = useState('description');

  const { data: product, isLoading, isError, error, refetch } = useGetProductQuery(id);
  const { data: reviews = [] } = useGetReviewsQuery({ productId: id, status: 'Approved' });
  const { data: products = [] } = useGetProductsQuery();
  const { data: settings } = useGetSettingsQuery();

  const related = useMemo(() => {
    if (!product) return [];
    const score = (p) => (p.fabricType === product.fabricType ? 2 : 0) + (p.season === product.season ? 1 : 0) + (p.suitType === product.suitType ? 0.5 : 0);
    return products
      .filter((p) => p.id !== product.id)
      .sort((a, b) => score(b) - score(a) || b.soldCount - a.soldCount)
      .slice(0, 4);
  }, [products, product]);

  const recentlyViewed = useMemo(() => {
    const map = new Map(products.map((p) => [String(p.id), p]));
    return recentIds
      .filter((rid) => rid !== String(id))
      .map((rid) => map.get(rid))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentIds, products, id]);

  useEffect(() => {
    if (product?.status === 'Active') dispatch(trackProductView(product.id));
    setTab('description');
  }, [product?.id, product?.status, dispatch]);

  const showReviews = () => {
    setTab('reviews');
    tabsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const notFound = (isError && error?.status === 404) || (product && product.status !== 'Active');

  let content;
  if (isLoading) content = <DetailsSkeleton />;
  else if (notFound)
    content = (
      <EmptyState
        icon="solar:box-minimalistic-linear"
        title="Product not found"
        description="This product may have been removed or is no longer available."
        actionLabel="Browse all fabrics"
        actionHref={paths.shop.products}
      />
    );
  else if (isError) content = <ErrorState title="Failed to load product" description={error?.message} onRetry={refetch} />;
  else {
    const fabricPage = getCatalogPage(FABRIC_SLUG[product.fabricType]);
    content = (
      <>
        <Helmet>
          <title>{`${product.name} - ${CONFIG.site.name}`}</title>
          <meta name="description" content={product.shortDescription} />
        </Helmet>

        <ShopBreadcrumbs
          sx={{ mb: 3 }}
          links={[
            { name: 'Home', href: paths.shop.root },
            { name: 'All Fabrics', href: paths.shop.products },
            ...(fabricPage ? [{ name: fabricPage.title, href: paths.shop.category(fabricPage.slug) }] : []),
            { name: product.name },
          ]}
        />

        <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1.1fr 1fr' }, alignItems: 'start' }}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: STICKY_TOP } }}>
            <ProductGallery key={product.id} product={product} />
          </Box>
          <ProductSummary key={product.id} product={product} reviewCount={reviews.length} onShowReviews={showReviews} />
        </Box>

        <Box sx={{ mt: { xs: 4, md: 8 } }}>
          <ProductInfoTabs ref={tabsRef} product={product} reviews={reviews} shipping={settings?.shipping} tab={tab} onTabChange={setTab} />
        </Box>

        {!!related.length && (
          <Box component="section" aria-labelledby="related-title" sx={{ mt: { xs: 6, md: 10 } }}>
            <SectionHeading id="related-title" title="You may also like" />
            <ProductGrid rail products={related} columns={{ xs: 2, md: 4 }} />
          </Box>
        )}

        {!!recentlyViewed.length && (
          <Box component="section" aria-labelledby="recent-title" sx={{ mt: { xs: 6, md: 8 } }}>
            <SectionHeading id="recent-title" title="Recently viewed" />
            <ProductGrid rail products={recentlyViewed} columns={{ xs: 2, md: 4 }} />
          </Box>
        )}
      </>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      {content}
    </Container>
  );
}
