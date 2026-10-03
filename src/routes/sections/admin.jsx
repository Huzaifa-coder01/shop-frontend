import { lazy } from 'react';
import { Outlet } from 'react-router-dom';

import { AdminLayout } from 'src/layouts/admin';

import { AdminGuard } from 'src/auth/guard/admin-guard';

// ----------------------------------------------------------------------
// Admin panel — lazy-loaded so store visitors never download it
// ----------------------------------------------------------------------

const DashboardPage = lazy(() => import('src/pages/admin/dashboard'));
const ProductListPage = lazy(() => import('src/pages/admin/products/list'));
const ProductCreatePage = lazy(() => import('src/pages/admin/products/new'));
const ProductEditPage = lazy(() => import('src/pages/admin/products/edit'));
const CategoriesPage = lazy(() => import('src/pages/admin/categories'));
const CollectionsPage = lazy(() => import('src/pages/admin/collections'));
const OrderListPage = lazy(() => import('src/pages/admin/orders/list'));
const OrderDetailsPage = lazy(() => import('src/pages/admin/orders/details'));
const CustomerListPage = lazy(() => import('src/pages/admin/customers/list'));
const CustomerDetailsPage = lazy(() => import('src/pages/admin/customers/details'));
const CouponsPage = lazy(() => import('src/pages/admin/coupons'));
const HomepageContentPage = lazy(() => import('src/pages/admin/homepage'));
const BannersPage = lazy(() => import('src/pages/admin/banners'));
const ReviewsPage = lazy(() => import('src/pages/admin/reviews'));
const ReportsPage = lazy(() => import('src/pages/admin/reports'));
const SettingsPage = lazy(() => import('src/pages/admin/settings'));

export const adminRoutes = [
  {
    path: 'admin',
    element: (
      <AdminGuard>
        <AdminLayout>
          <Outlet />
        </AdminLayout>
      </AdminGuard>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      {
        path: 'products',
        children: [
          { index: true, element: <ProductListPage /> },
          { path: 'new', element: <ProductCreatePage /> },
          { path: ':id/edit', element: <ProductEditPage /> },
        ],
      },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'collections', element: <CollectionsPage /> },
      {
        path: 'orders',
        children: [
          { index: true, element: <OrderListPage /> },
          { path: ':id', element: <OrderDetailsPage /> },
        ],
      },
      {
        path: 'customers',
        children: [
          { index: true, element: <CustomerListPage /> },
          { path: ':id', element: <CustomerDetailsPage /> },
        ],
      },
      { path: 'coupons', element: <CouponsPage /> },
      { path: 'homepage', element: <HomepageContentPage /> },
      { path: 'banners', element: <BannersPage /> },
      { path: 'reviews', element: <ReviewsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
];
