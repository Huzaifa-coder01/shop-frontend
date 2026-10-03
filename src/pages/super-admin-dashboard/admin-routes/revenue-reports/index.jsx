import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { RevenueReportView } from 'src/sections/_super-admin/revenue-report-view/revenue-report-view';

// ----------------------------------------------------------------------

const metadata = { title: `Revenue Reports - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <RevenueReportView />
    </>
  );
}
