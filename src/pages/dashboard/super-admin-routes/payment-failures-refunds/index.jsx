import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AdminComingSoonView } from 'src/sections/coming-soon/admin-coming-soon-view';

// ----------------------------------------------------------------------

const metadata = { title: `Payment Failures & Refunds - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AdminComingSoonView title="Payment Failures & Refunds" />
    </>
  );
}
