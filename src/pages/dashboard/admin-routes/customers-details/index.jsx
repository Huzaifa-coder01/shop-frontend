import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import CustomersDetailView from 'src/sections/_active/customers-detail-view/customer-detail-view';

// ----------------------------------------------------------------------

const metadata = { title: `Customer Details - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CustomersDetailView />
    </>
  );
}
