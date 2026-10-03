// ----------------------------------------------------------------------
// Homepage CMS seed (GET /homepage).
// `placement: 'layout'` sections live in the store chrome (announcement, footer)
// and are not reorderable; `placement: 'body'` sections render on the home page in `order`.
// ----------------------------------------------------------------------

const BODY_SECTIONS = [
  {
    id: 'hero',
    type: 'hero',
    title: 'Hero Banner',
    content: {
      eyebrow: 'New Season · 2026',
      headline: 'Grace in Every Thread',
      subtext: 'Discover timeless fabrics for the modern woman.',
      ctaText: 'Shop New Collection',
      ctaLink: '/new-arrivals',
      secondaryCtaText: 'Explore All Fabrics',
      secondaryCtaLink: '/products',
      image: '/assets/images/shop/hero/hero-white-dupatta.jpg',
      // Supporting photos shown beside the main hero image
      gallery: ['/assets/images/shop/products/pink-lawn-3pc-1.jpg', '/assets/images/shop/products/green-reshmi-3pc.jpg'],
    },
  },
  {
    id: 'categories',
    type: 'categories',
    title: 'Category Tiles',
    content: { heading: 'Shop by Category', subheading: 'Find the perfect fabric for every season and occasion' },
  },
  {
    id: 'collection-2-piece',
    type: 'collection',
    title: '2 Piece Collection',
    content: { collectionId: '2-piece', heading: '2 Piece Collection', subheading: 'Shirt & trouser sets for effortless elegance', ctaLink: '/2-piece' },
  },
  {
    id: 'collection-3-piece',
    type: 'collection',
    title: '3 Piece Collection',
    content: { collectionId: '3-piece', heading: '3 Piece Collection', subheading: 'Complete ensembles with a graceful dupatta', ctaLink: '/3-piece', reverse: true },
  },
  {
    id: 'featured-products',
    type: 'products',
    title: 'Featured Products',
    content: { heading: 'Featured Products', subheading: 'Handpicked favourites from our latest edit', source: 'featured', limit: 8, ctaLink: '/products' },
  },
  {
    id: 'season-summer',
    type: 'season',
    title: 'Summer Collection',
    content: {
      season: 'Summer',
      collectionId: 'summer',
      heading: 'Summer Collection',
      subheading: 'Breathable fabrics for sunny days',
      ctaLink: '/summer',
    },
  },
  {
    id: 'season-winter',
    type: 'season',
    title: 'Winter Collection',
    content: {
      season: 'Winter',
      collectionId: 'winter',
      heading: 'Winter Collection',
      subheading: 'Warmth woven with tradition',
      ctaLink: '/winter',
    },
  },
  {
    id: 'new-arrivals',
    type: 'products',
    title: 'New Arrivals',
    content: { heading: 'New Arrivals', subheading: 'Fresh designs, just landed', source: 'new-arrivals', limit: 4, ctaLink: '/new-arrivals' },
  },
  {
    id: 'promo',
    type: 'promo',
    title: 'Promotional Banner',
    content: { bannerId: 'banner-eid' },
  },
  {
    id: 'best-sellers',
    type: 'products',
    title: 'Best Sellers',
    content: { heading: 'Best Sellers', subheading: 'Our most-loved suits, chosen by you', source: 'best-sellers', limit: 4, ctaLink: '/products?sort=bestselling' },
  },
  {
    id: 'trust',
    type: 'trust',
    title: 'Trust Badges',
    content: {
      badges: [
        { icon: 'solar:medal-ribbons-star-bold-duotone', title: 'Premium Quality Fabrics', text: 'Carefully sourced & quality checked' },
        { icon: 'solar:hand-money-bold-duotone', title: 'Cash on Delivery', text: 'Pay when your order arrives' },
        { icon: 'solar:delivery-bold-duotone', title: 'Nationwide Delivery', text: 'We deliver all over Pakistan' },
        { icon: 'solar:cart-check-bold-duotone', title: 'Easy Order Process', text: 'Order in a few simple steps' },
        { icon: 'solar:shield-keyhole-bold-duotone', title: 'Secure Payments', text: 'Your information stays protected' },
      ],
    },
  },
  {
    id: 'newsletter',
    type: 'newsletter',
    title: 'Newsletter',
    content: {
      heading: 'Join the Insaf Family',
      subheading: 'Be the first to know about new arrivals, exclusive offers and seasonal sales.',
      buttonText: 'Subscribe',
    },
  },
];

const LAYOUT_SECTIONS = [
  {
    id: 'announcement',
    type: 'announcement',
    title: 'Announcement Bar',
    content: {
      messages: ['Free Shipping on Orders Above PKR 5,000', 'Cash on Delivery Nationwide'],
    },
  },
  {
    id: 'footer',
    type: 'footer',
    title: 'Footer',
    content: {
      about: 'New Insaf Cloth House brings you premium unstitched ladies’ suits — from breezy summer lawn to cosy winter khaddar — with trusted quality since 1998.',
      showNewsletter: false,
      copyright: 'New Insaf Cloth House. All rights reserved.',
    },
  },
];

export const MOCK_HOMEPAGE = {
  sections: [
    ...BODY_SECTIONS.map((section, index) => ({ ...section, placement: 'body', visible: true, order: index + 1 })),
    ...LAYOUT_SECTIONS.map((section, index) => ({ ...section, placement: 'layout', visible: true, order: index + 1 })),
  ],
  updatedAt: '2026-09-10T10:00:00.000Z',
};
