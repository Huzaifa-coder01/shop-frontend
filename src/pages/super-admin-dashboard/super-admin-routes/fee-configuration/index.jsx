import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CommissionMasterListView } from 'src/sections/_super-admin/commission-master-view/commission-master-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Fee Configuration - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CommissionMasterListView />
    </>
  );
}
