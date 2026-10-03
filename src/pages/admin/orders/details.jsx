import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { OrderDetailsView } from 'src/sections/admin/orders';

// ----------------------------------------------------------------------

const metadata = { title: `Order Details | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <OrderDetailsView />
    </>
  );
}
