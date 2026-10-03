import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CategoriesView } from 'src/sections/admin/categories';

// ----------------------------------------------------------------------

const metadata = { title: `Categories | Admin - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <CategoriesView />
    </>
  );
}
