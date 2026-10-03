import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingReferralsListView } from 'src/sections/_active/marketing-view/marketing-referrals-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Referral Programme | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingReferralsListView />
    </>
  );
}
