import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ReviewsView } from 'src/sections/admin/reviews';

// ----------------------------------------------------------------------

const metadata = { title: `Reviews | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <ReviewsView />
    </>
  );
}
