import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { BookingsListView } from 'src/sections/_active/bookings-view/bookings-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Bookings - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <BookingsListView />
    </>
  );
}
