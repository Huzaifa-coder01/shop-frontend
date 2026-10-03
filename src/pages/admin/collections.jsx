import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CollectionsView } from 'src/sections/admin/collections';

// ----------------------------------------------------------------------

const metadata = { title: `Collections | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <CollectionsView />
    </>
  );
}
