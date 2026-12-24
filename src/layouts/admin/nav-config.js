import { paths } from 'src/routes/paths';

export const ADMIN_NAV = [
  {
    subheader: 'Overview',
    items: [
      { title: 'Dashboard', href: paths.admin.root, icon: 'solar:home-angle-linear', exact: true },
      { title: 'Reports', href: paths.admin.reports, icon: 'solar:chart-square-linear' },
    ],
  },
  {
    subheader: 'Catalogue',
    items: [
      {
        title: 'Products',
        href: paths.admin.products.root,
        icon: 'solar:bag-4-linear',
        children: [
          { title: 'All Products', href: paths.admin.products.root, exact: true },
          { title: 'Add Product', href: paths.admin.products.new },
        ],
      },
      { title: 'Categories', href: paths.admin.categories, icon: 'solar:widget-4-linear' },
      { title: 'Collections', href: paths.admin.collections, icon: 'solar:bookmark-square-linear' },
    ],
  },
  {
    subheader: 'Sales',
    items: [
      { title: 'Orders', href: paths.admin.orders.root, icon: 'solar:cart-large-2-linear', badge: 'pendingOrders' },
      { title: 'Customers', href: paths.admin.customers.root, icon: 'solar:users-group-rounded-linear' },
      { title: 'Coupons & Offers', href: paths.admin.coupons, icon: 'solar:ticket-sale-linear' },
      { title: 'Reviews', href: paths.admin.reviews, icon: 'solar:star-linear', badge: 'pendingReviews' },
    ],
  },
  {
    subheader: 'Storefront',
    items: [
      { title: 'Homepage Content', href: paths.admin.homepage, icon: 'solar:monitor-smartphone-linear' },
      { title: 'Banners', href: paths.admin.banners, icon: 'solar:gallery-wide-linear' },
      { title: 'Settings', href: paths.admin.settings, icon: 'solar:settings-linear' },
    ],
  },
];
