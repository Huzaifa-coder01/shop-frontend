import { lazy } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import { StoreLayout } from 'src/layouts/store';

import { CATALOG_PAGES } from 'src/features/products/catalog-pages';

// ----------------------------------------------------------------------
// Public store — New Insaf Cloth House
// ----------------------------------------------------------------------

const HomePage = lazy(() => import('src/pages/store/home'));
const ProductsPage = lazy(() => import('src/pages/store/products'));
const SearchPage = lazy(() => import('src/pages/store/search'));
const ProductDetailsPage = lazy(() => import('src/pages/store/product-details'));
const CartPage = lazy(() => import('src/pages/store/cart'));
const CheckoutPage = lazy(() => import('src/pages/store/checkout'));
const OrderConfirmationPage = lazy(() => import('src/pages/store/order-confirmation'));
const WishlistPage = lazy(() => import('src/pages/store/wishlist'));
const TrackOrderPage = lazy(() => import('src/pages/store/track-order'));

export const storeRoutes = [
  {
    element: (
      <StoreLayout>
        <Outlet />
      </StoreLayout>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'store', element: <Navigate to="/" replace /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:id', element: <ProductDetailsPage /> },
      ...CATALOG_PAGES.map((page) => ({ path: page.slug, element: <ProductsPage page={page} /> })),
      { path: 'search', element: <SearchPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'order-confirmation/:id', element: <OrderConfirmationPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'track-order', element: <TrackOrderPage /> },
    ],
  },
];
