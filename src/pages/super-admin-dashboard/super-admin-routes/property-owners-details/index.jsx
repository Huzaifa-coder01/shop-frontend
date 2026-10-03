import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import CustomersDetailView from 'src/sections/_super-admin/property-owners-detail-view/property-owners-detail-view';

// ----------------------------------------------------------------------

const metadata = { title: `Property Owner Details - ${CONFIG.site.name}` };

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
