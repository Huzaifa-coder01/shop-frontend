import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AdminCustomersListView } from 'src/sections/_super-admin/admin-users-view/admin-users-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Admin & Roles - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AdminCustomersListView />
    </>
  );
}
