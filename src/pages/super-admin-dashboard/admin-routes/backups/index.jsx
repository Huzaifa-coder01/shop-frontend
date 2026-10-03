import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { BackupsListView } from 'src/sections/_super-admin/backups-view/backups-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Backups - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <BackupsListView />
    </>
  );
}
