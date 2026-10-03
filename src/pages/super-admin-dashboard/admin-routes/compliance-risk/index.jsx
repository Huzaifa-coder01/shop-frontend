import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ComplianceRiskListView } from 'src/sections/_super-admin/compliance-risk-view/compliance-risk-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Compliance & Risk - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ComplianceRiskListView />
    </>
  );
}
