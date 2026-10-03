import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { WishlistView } from 'src/sections/store/wishlist';

// ----------------------------------------------------------------------

const metadata = { title: `My Wishlist - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <WishlistView />
    </>
  );
}
