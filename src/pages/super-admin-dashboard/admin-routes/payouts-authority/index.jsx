import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { PayoutListView } from 'src/sections/_super-admin/payouts-authority-view/payouts-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Payout Authority - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <PayoutListView />
    </>
  );
}
