import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingEmailCampaignsListView } from 'src/sections/_active/marketing-view/marketing-email-campaigns-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Email Campaigns | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingEmailCampaignsListView />
    </>
  );
}
