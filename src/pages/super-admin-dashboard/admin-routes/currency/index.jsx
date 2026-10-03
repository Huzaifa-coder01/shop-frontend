import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import CurrencyView from 'src/sections/_super-admin/currency-view/currency-view';

// ----------------------------------------------------------------------

const metadata = { title: `Currency - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CurrencyView />
    </>
  );
}
