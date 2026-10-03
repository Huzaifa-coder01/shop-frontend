// Seed collections (GET /collections). `productIds` is the curated product list.

const IMG = '/assets/images/shop/products';

export const MOCK_COLLECTIONS = [
  {
    id: 'summer',
    coverImage: `${IMG}/pink-lawn-3pc-2.jpg`,
    name: 'Summer Collection',
    slug: 'summer',
    description: 'Lawn, cotton, chiffon dupatta and replica prints designed for the Pakistani summer.',
    productIds: [1, 11, 22, 17, 2, 7, 8, 9],
    artwork: { base: '#F2D7D9', accent: '#B08D57', motif: 'floral' },
  },
  {
    id: 'winter',
    coverImage: `${IMG}/black-embroidered-3pc.jpg`,
    name: 'Winter Collection',
    slug: 'winter',
    description: 'Warm khaddar, rich linen and lustrous reshmi for cosy, stylish winters.',
    productIds: [21, 4, 6, 16, 23, 15, 19, 12],
    artwork: { base: '#3B1219', accent: '#D4B98A', motif: 'paisley' },
  },
  {
    id: '2-piece',
    coverImage: `${IMG}/yellow-khaddar-2pc.jpg`,
    name: '2 Piece Collection',
    slug: '2-piece',
    description: 'Shirt and trouser sets for effortless everyday elegance.',
    productIds: [2, 8, 10, 5],
    artwork: { base: '#E3A9AE', accent: '#6B1F2B', motif: 'buti' },
  },
  {
    id: '3-piece',
    coverImage: `${IMG}/white-formal-3pc-1.jpg`,
    name: '3 Piece Collection',
    slug: '3-piece',
    description: 'Complete ensembles with a graceful dupatta for every occasion.',
    productIds: [3, 23, 1, 18, 7],
    artwork: { base: '#7A2533', accent: '#D4B98A', motif: 'damask' },
  },
  {
    id: 'new-arrivals',
    coverImage: `${IMG}/yellow-lawn-2pc-2.jpg`,
    name: 'New Arrivals',
    slug: 'new-arrivals',
    description: 'The latest designs, fresh in store.',
    productIds: [17, 13, 5, 10, 21, 2, 6],
    artwork: { base: '#F3EAD8', accent: '#6B1F2B', motif: 'geometric' },
  },
  {
    id: 'best-sellers',
    coverImage: `${IMG}/blue-silk-3pc-1.jpg`,
    name: 'Best Sellers',
    slug: 'best-sellers',
    description: 'Our most-loved suits, chosen by you.',
    productIds: [8, 7, 3, 1, 12, 4],
    artwork: { base: '#B08D57', accent: '#6B1F2B', motif: 'damask' },
  },
].map((collection, index) => ({ active: true, order: index + 1, ...collection }));
