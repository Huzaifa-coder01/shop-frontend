import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CitiesListView } from 'src/sections/_super-admin/cities-view/cities-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Cities & Zones - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CitiesListView />
    </>
  );
}
