import { memo } from 'react';

import { HomeHero } from './home-hero';
import { HomeTrust, HomePromo, HomeSeason, HomeCollection, HomeNewsletter, HomeCategories, HomeProductRail } from './home-sections';

// ----------------------------------------------------------------------
// Maps a CMS section `type` to its component. Shared by the storefront and
// the admin Homepage Content preview so both always render identically.
// ----------------------------------------------------------------------

const RENDERERS = {
  hero: ({ section }) => <HomeHero content={section.content} />,
  categories: HomeCategories,
  collection: HomeCollection,
  season: HomeSeason,
  products: HomeProductRail,
  promo: HomePromo,
  trust: HomeTrust,
  newsletter: HomeNewsletter,
};

function HomeSectionRendererBase({ section, data }) {
  const Component = RENDERERS[section.type];
  if (!Component) return null;
  return <Component section={section} data={data} />;
}

export const HomeSectionRenderer = memo(HomeSectionRendererBase);
