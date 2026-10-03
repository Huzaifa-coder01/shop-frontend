import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { OrderConfirmationView } from 'src/sections/store/checkout';

// ----------------------------------------------------------------------

const metadata = { title: `Order Confirmed - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <OrderConfirmationView />
    </>
  );
}
