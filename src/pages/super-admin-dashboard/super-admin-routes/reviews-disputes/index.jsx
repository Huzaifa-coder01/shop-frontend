import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ReviewsDisputesListView } from 'src/sections/_super-admin/reviews-disputes-view/reviews-disputes-list-view';

// ----------------------------------------------------------------------

const metadata = { title: `Reviews & Disputes - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ReviewsDisputesListView />
    </>
  );
}
