import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { DriversListView } from 'src/sections/_super-admin/drivers-view/drivers-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Car Owners & Drivers - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DriversListView />
    </>
  );
}
