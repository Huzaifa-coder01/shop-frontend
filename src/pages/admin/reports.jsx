import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ReportsView } from 'src/sections/admin/reports';

// ----------------------------------------------------------------------

const metadata = { title: `Reports | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <ReportsView />
    </>
  );
}
