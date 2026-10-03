import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { HomepageContentView } from 'src/sections/admin/homepage';

// ----------------------------------------------------------------------

const metadata = { title: `Homepage Content | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <HomepageContentView />
    </>
  );
}
