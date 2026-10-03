import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ProductDetailsView } from 'src/sections/store/product-details';

// ----------------------------------------------------------------------

const metadata = { title: `Product - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <ProductDetailsView />
    </>
  );
}
