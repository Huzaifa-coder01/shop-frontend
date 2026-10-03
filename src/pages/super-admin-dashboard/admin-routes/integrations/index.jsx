import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { IntegrationsListView } from 'src/sections/_super-admin/integrations-view/integrations-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Integrations - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <IntegrationsListView />
    </>
  );
}
