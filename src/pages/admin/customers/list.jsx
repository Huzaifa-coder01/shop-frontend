import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CustomerListView } from 'src/sections/admin/customers';

// ----------------------------------------------------------------------

const metadata = { title: `Customers | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <CustomerListView />
    </>
  );
}
