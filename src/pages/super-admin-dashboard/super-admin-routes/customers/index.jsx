import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CustomersListView } from 'src/sections/_super-admin/customers-view/customer-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Customers - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CustomersListView />
    </>
  );
}
