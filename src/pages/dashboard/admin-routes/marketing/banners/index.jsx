import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingBannersListView } from 'src/sections/_active/marketing-view/marketing-banners-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Banners & Promotions | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingBannersListView />
    </>
  );
}
