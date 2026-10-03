import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { NotificationsListView } from 'src/sections/_super-admin/notifications-view/notifications-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Notifications - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <NotificationsListView />
    </>
  );
}
