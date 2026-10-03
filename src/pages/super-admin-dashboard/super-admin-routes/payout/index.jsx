import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { PayoutView } from 'src/sections/_super-admin/payout-view/payout-view';

// ----------------------------------------------------------------------

const metadata = { title: `Payout - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <PayoutView />
    </>
  );
}
