import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { GroupsListView } from 'src/sections/_super-admin/groups-view/groups-list-view';

import { AdminComingSoonView } from 'src/sections/coming-soon/admin-coming-soon-view';

// ----------------------------------------------------------------------

const metadata = { title: `Groups Management - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <GroupsListView />
    </>
  );
}
