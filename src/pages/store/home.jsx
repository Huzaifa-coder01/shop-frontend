import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { HomeView } from 'src/sections/store/home';

// ----------------------------------------------------------------------

const metadata = { title: `${CONFIG.site.name} | Premium Unstitched Ladies Suits` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <HomeView />
    </>
  );
}
