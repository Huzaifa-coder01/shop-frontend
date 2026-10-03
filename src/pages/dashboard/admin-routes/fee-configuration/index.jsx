import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import FeeConfigurationView from 'src/sections/_active/fee-configuration-view/fee-configuration-view';

// ----------------------------------------------------------------------

const metadata = { title: `Fee Configuration - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <FeeConfigurationView/>
    </>
  );
}
