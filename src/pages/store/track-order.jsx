import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { TrackOrderView } from 'src/sections/store/checkout';

// ----------------------------------------------------------------------

const metadata = { title: `Track My Order - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <TrackOrderView />
    </>
  );
}
