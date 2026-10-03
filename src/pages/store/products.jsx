import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ProductListingView } from 'src/sections/store/products';

import { ALL_PRODUCTS_PAGE } from 'src/features/products/catalog-pages';

// ----------------------------------------------------------------------

export default function Page({ page = ALL_PRODUCTS_PAGE }) {
  return (
    <>
      <Helmet>
        <title>{`${page.title} - ${CONFIG.site.name}`}</title>
        <meta name="description" content={page.description} />
      </Helmet>

      <ProductListingView key={page.slug} page={page} />
    </>
  );
}
