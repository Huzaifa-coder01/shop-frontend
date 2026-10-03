import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export const ADMIN_NAV = [
  {
    subheader: 'Overview',
    items: [
      { title: 'Dashboard', href: paths.admin.root, icon: 'solar:home-angle-bold-duotone', exact: true },
      { title: 'Reports', href: paths.admin.reports, icon: 'solar:chart-square-bold-duotone' },
    ],
  },
  {
    subheader: 'Catalogue',
    items: [
      {
        title: 'Products',
        href: paths.admin.products.root,
        icon: 'solar:bag-4-bold-duotone',
        children: [
          { title: 'All Products', href: paths.admin.products.root, exact: true },
          { title: 'Add Product', href: paths.admin.products.new },
        ],
      },
      { title: 'Categories', href: paths.admin.categories, icon: 'solar:widget-4-bold-duotone' },
      { title: 'Collections', href: paths.admin.collections, icon: 'solar:bookmark-square-bold-duotone' },
    ],
  },
  {
    subheader: 'Sales',
    items: [
      { title: 'Orders', href: paths.admin.orders.root, icon: 'solar:cart-large-2-bold-duotone', badge: 'pendingOrders' },
      { title: 'Customers', href: paths.admin.customers.root, icon: 'solar:users-group-rounded-bold-duotone' },
      { title: 'Coupons & Offers', href: paths.admin.coupons, icon: 'solar:ticket-sale-bold-duotone' },
      { title: 'Reviews', href: paths.admin.reviews, icon: 'solar:star-bold-duotone', badge: 'pendingReviews' },
    ],
  },
  {
    subheader: 'Storefront',
    items: [
      { title: 'Homepage Content', href: paths.admin.homepage, icon: 'solar:monitor-smartphone-bold-duotone' },
      { title: 'Banners', href: paths.admin.banners, icon: 'solar:gallery-wide-bold-duotone' },
      { title: 'Settings', href: paths.admin.settings, icon: 'solar:settings-bold-duotone' },
    ],
  },
];
