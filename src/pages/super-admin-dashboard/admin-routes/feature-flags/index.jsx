import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { FeatureFlagsListView } from 'src/sections/_super-admin/feature-flags-view/feature-flags-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Feature Flags - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <FeatureFlagsListView />
    </>
  );
}
