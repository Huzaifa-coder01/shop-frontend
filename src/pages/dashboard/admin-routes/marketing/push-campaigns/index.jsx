import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingPushCampaignsListView } from 'src/sections/_active/marketing-view/marketing-push-campaigns-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Push Campaigns | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingPushCampaignsListView />
    </>
  );
}
