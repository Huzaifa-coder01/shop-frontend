import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import SystemHealthView from 'src/sections/_super-admin/system-health-view/system-health-view';

// ----------------------------------------------------------------------

const metadata = { title: `System Health - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <SystemHealthView />
    </>
  );
}
