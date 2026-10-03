// ----------------------------------------------------------------------
// Every store listing route (/lawn, /summer, /sale ...) is described here.
// `preset` is merged into the listing filters and locked for that page.
// ----------------------------------------------------------------------

export const ALL_PRODUCTS_PAGE = {
  slug: 'products',
  title: 'All Fabrics',
  description: 'Explore our complete range of premium unstitched 2 piece and 3 piece suits for every season.',
  preset: {},
};

export const CATALOG_PAGES = [
  {
    slug: '2-piece',
    title: '2 Piece Suits',
    description: 'Effortless shirt and trouser sets — perfect for everyday elegance.',
    preset: { suitTypes: ['2 Piece'] },
  },
  {
    slug: '3-piece',
    title: '3 Piece Suits',
    description: 'Complete ensembles with shirt, trouser and a graceful dupatta.',
    preset: { suitTypes: ['3 Piece'] },
  },
  {
    slug: 'lawn',
    title: 'Lawn',
    description: 'Breathable, finely printed lawn for the Pakistani summer.',
    preset: { fabrics: ['Lawn'] },
  },
  {
    slug: 'cotton',
    title: 'Cotton',
    description: 'Soft, durable cotton that stays comfortable all day long.',
    preset: { fabrics: ['Cotton'] },
  },
  {
    slug: 'chiffon-dupattas',
    title: 'Chiffon Dupatta',
    description: 'Suits paired with airy, embroidered chiffon dupattas.',
    preset: { fabrics: ['Chiffon Dupatta'] },
  },
  {
    slug: 'replica',
    title: 'Replica',
    description: 'Designer-inspired prints and embroideries at accessible prices.',
    preset: { fabrics: ['Replica'] },
  },
  {
    slug: 'khaddar',
    title: 'Khaddar',
    description: 'Warm, textured khaddar for crisp winter days.',
    preset: { fabrics: ['Khaddar'] },
  },
  {
    slug: 'linen',
    title: 'Linen',
    description: 'Rich linen with a soft drape and lasting colour.',
    preset: { fabrics: ['Linen'] },
  },
  {
    slug: 'reshmi',
    title: 'Reshmi',
    description: 'Lustrous reshmi fabrics for festive and formal occasions.',
    preset: { fabrics: ['Reshmi'] },
  },
  {
    slug: 'summer',
    title: 'Summer Collection',
    description: 'Lawn, cotton, chiffon and replica prints made for sunny days.',
    preset: { seasons: ['Summer'] },
  },
  {
    slug: 'winter',
    title: 'Winter Collection',
    description: 'Khaddar, linen and reshmi to keep you warm in style.',
    preset: { seasons: ['Winter'] },
  },
  {
    slug: 'new-arrivals',
    title: 'New Arrivals',
    description: 'Fresh designs, just landed in store.',
    preset: { flags: ['newArrival'] },
    defaultSort: 'newest',
  },
  {
    slug: 'sale',
    title: 'Sale',
    description: 'Beautiful fabrics at special prices — while stocks last.',
    preset: { flags: ['onSale'] },
  },
];

export const getCatalogPage = (slug) => CATALOG_PAGES.find((page) => page.slug === slug);

// ----------------------------------------------------------------------
// Store link for a category tile: its dedicated page when one exists,
// otherwise the product listing pre-filtered by the category's value.

const GROUP_PARAM = { 'Suit Type': 'suit', Fabric: 'fabric', Season: 'season' };
const GROUP_FIELD = { 'Suit Type': 'suitType', Fabric: 'fabricType', Season: 'season' };

export function categoryHref(category) {
  if (getCatalogPage(category.slug)) return `/${category.slug}`;
  return `/products?${GROUP_PARAM[category.group] ?? 'fabric'}=${encodeURIComponent(category.filterValue)}`;
}

export function countCategoryProducts(category, products) {
  const field = GROUP_FIELD[category.group] ?? 'fabricType';
  return products.filter((p) => p.status === 'Active' && p[field] === category.filterValue).length;
}
