import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import AdminUserDetailView from 'src/sections/_super-admin/admin-users-detail-view/admin-user-detail-view';

// ----------------------------------------------------------------------

const metadata = { title: `Administrator Details - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AdminUserDetailView />
    </>
  );
}
