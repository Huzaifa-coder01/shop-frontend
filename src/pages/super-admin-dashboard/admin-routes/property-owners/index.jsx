import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { PropertyOwnersListView } from 'src/sections/_super-admin/property-owners-view/property-owners-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Property Owners - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <PropertyOwnersListView />
    </>
  );
}
