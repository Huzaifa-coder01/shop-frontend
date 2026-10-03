import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import CityDetailView from 'src/sections/_super-admin/cities-detail-view/city-detail-view';

// ----------------------------------------------------------------------

const metadata = { title: `City Details - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CityDetailView />
    </>
  );
}
