import { PRICE_RANGES } from 'src/utils/constants';

import { isOnSale, getEffectivePrice } from './product-utils';

// ----------------------------------------------------------------------

export const EMPTY_FILTERS = {
  seasons: [],
  suitTypes: [],
  fabrics: [],
  prices: [],
  availability: [],
  colors: [],
  flags: [],
};

// filter key -> URL query param
export const FILTER_PARAMS = {
  seasons: 'season',
  suitTypes: 'suit',
  fabrics: 'fabric',
  prices: 'price',
  availability: 'stock',
  colors: 'color',
};

const FLAG_TESTS = {
  newArrival: (p) => p.newArrival,
  onSale: isOnSale,
  featured: (p) => p.featured,
  bestseller: (p) => p.bestseller,
};

const matchesAny = (selected, value) => !selected?.length || selected.includes(value);

export function matchesSearch(product, query) {
  if (!query) return true;
  const haystack = [product.name, product.subtitle, product.sku, product.fabricType, product.suitType, product.season, ...(product.colors ?? []), ...(product.tags ?? [])]
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function filterProducts(products, filters, query = '') {
  return products.filter((product) => {
    const price = getEffectivePrice(product);
    return (
      matchesAny(filters.seasons, product.season) &&
      matchesAny(filters.suitTypes, product.suitType) &&
      matchesAny(filters.fabrics, product.fabricType) &&
      (!filters.colors?.length || product.colors?.some((c) => filters.colors.includes(c))) &&
      (!filters.prices?.length ||
        filters.prices.some((id) => {
          const range = PRICE_RANGES.find((r) => r.id === id);
          return range && price >= range.min && price <= range.max;
        })) &&
      (!filters.availability?.length || filters.availability.some((id) => (id === 'in-stock' ? product.stock > 0 : product.stock <= 0))) &&
      (!filters.flags?.length || filters.flags.every((flag) => FLAG_TESTS[flag]?.(product))) &&
      matchesSearch(product, query)
    );
  });
}

const SORTERS = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || Number(b.stock > 0) - Number(a.stock > 0) || b.soldCount - a.soldCount,
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  'price-asc': (a, b) => getEffectivePrice(a) - getEffectivePrice(b),
  'price-desc': (a, b) => getEffectivePrice(b) - getEffectivePrice(a),
  bestselling: (a, b) => (b.soldCount ?? 0) - (a.soldCount ?? 0),
  'name-asc': (a, b) => a.name.localeCompare(b.name),
};

export function sortProducts(products, sortBy = 'featured') {
  return [...products].sort(SORTERS[sortBy] ?? SORTERS.featured);
}

export const countActiveFilters = (filters) => Object.values(filters).reduce((sum, list) => sum + (list?.length ?? 0), 0);

/** Picks products for a homepage rail / collection */
export function selectProductsBySource(products, source, limit = 8) {
  const published = products.filter((p) => p.status === 'Active');
  const pools = {
    featured: () => published.filter((p) => p.featured),
    'new-arrivals': () =>
      sortProducts(
        published.filter((p) => p.newArrival),
        'newest'
      ),
    'best-sellers': () => sortProducts(published, 'bestselling'),
    sale: () => published.filter(isOnSale),
  };
  return (pools[source]?.() ?? published).slice(0, limit);
}

export function productsForCollection(products, collection, limit) {
  if (!collection) return [];
  const map = new Map(products.map((p) => [String(p.id), p]));
  const list = collection.productIds.map((id) => map.get(String(id))).filter((p) => p && p.status === 'Active');
  return limit ? list.slice(0, limit) : list;
}
