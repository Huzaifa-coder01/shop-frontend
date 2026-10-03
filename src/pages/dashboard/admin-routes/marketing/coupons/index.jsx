import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingCouponsListView } from 'src/sections/_active/marketing-view/marketing-coupons-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Coupons & Discounts | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingCouponsListView />
    </>
  );
}
