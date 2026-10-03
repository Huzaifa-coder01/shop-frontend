import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ProductListingView } from 'src/sections/store/products';

// ----------------------------------------------------------------------

const SEARCH_PAGE = {
  slug: 'search',
  title: 'Search',
  description: 'Search our complete range of unstitched fabrics.',
  preset: {},
};

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{`Search - ${CONFIG.site.name}`}</title>
      </Helmet>

      <ProductListingView page={SEARCH_PAGE} isSearch />
    </>
  );
}
