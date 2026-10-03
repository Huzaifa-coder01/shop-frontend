import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CartView } from 'src/sections/store/cart';

// ----------------------------------------------------------------------

const metadata = { title: `Shopping Cart - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <CartView />
    </>
  );
}
