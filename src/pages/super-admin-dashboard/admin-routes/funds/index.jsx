import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { FundsListView } from 'src/sections/_super-admin/funds-view/funds-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Properties - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <FundsListView />
    </>
  );
}
