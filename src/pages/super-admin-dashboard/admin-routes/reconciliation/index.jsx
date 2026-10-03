import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ReconciliationListView } from 'src/sections/_super-admin/reconciliation-view/reconciliation-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Reconciliation - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ReconciliationListView />
    </>
  );
}
