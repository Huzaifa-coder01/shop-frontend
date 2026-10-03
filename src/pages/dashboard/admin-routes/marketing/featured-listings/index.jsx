import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MarketingFeaturedListingsListView } from 'src/sections/_active/marketing-view/marketing-featured-listings-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Featured Listings | Marketing - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MarketingFeaturedListingsListView />
    </>
  );
}
