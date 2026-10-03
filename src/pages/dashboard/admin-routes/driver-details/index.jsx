import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import DriversDetailView from 'src/sections/_active/drivers-detail-view/drivers-detail-view';

// ----------------------------------------------------------------------

const metadata = { title: `Car Owner & Driver Details - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DriversDetailView />
    </>
  );
}
