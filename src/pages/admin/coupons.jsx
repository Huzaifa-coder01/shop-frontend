import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CouponsView } from 'src/sections/admin/coupons';

// ----------------------------------------------------------------------

const metadata = { title: `Coupons & Offers | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <CouponsView />
    </>
  );
}
