import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AuditLogListView } from 'src/sections/_active/audit-log-view/audit-log-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Audit Log - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AuditLogListView />
    </>
  );
}
