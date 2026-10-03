import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import ProtectedRoute from 'src/auth/guard/custom-auth-guard';

const IndexPage = lazy(() => import('src/pages/dashboard'));
const OverviewEcommercePage = lazy(() => import('src/pages/dashboard/ecommerce'));
const OverviewAnalyticsPage = lazy(() => import('src/pages/dashboard/analytics'));
const OverviewBankingPage = lazy(() => import('src/pages/dashboard/active-routes/banking'));
const OverviewBookingPage = lazy(() => import('src/pages/dashboard/booking'));
const OverviewFilePage = lazy(() => import('src/pages/dashboard/file'));
const OverviewCoursePage = lazy(() => import('src/pages/dashboard/course'));
const ProductDetailsPage = lazy(() => import('src/pages/dashboard/product/details'));
const ProductListPage = lazy(() => import('src/pages/dashboard/product/list'));
const ProductCreatePage = lazy(() => import('src/pages/dashboard/product/new'));
const ProductEditPage = lazy(() => import('src/pages/dashboard/product/edit'));
const OrderListPage = lazy(() => import('src/pages/dashboard/order/list'));
const OrderDetailsPage = lazy(() => import('src/pages/dashboard/order/details'));
const InvoiceListPage = lazy(() => import('src/pages/dashboard/invoice/list'));
const InvoiceDetailsPage = lazy(() => import('src/pages/dashboard/invoice/details'));
const InvoiceCreatePage = lazy(() => import('src/pages/dashboard/invoice/new'));
const InvoiceEditPage = lazy(() => import('src/pages/dashboard/invoice/edit'));
const UserProfilePage = lazy(() => import('src/pages/dashboard/user/profile'));
const UserCardsPage = lazy(() => import('src/pages/dashboard/user/cards'));
const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const UserAccountPage = lazy(() => import('src/pages/dashboard/user/account'));
const UserCreatePage = lazy(() => import('src/pages/dashboard/user/new'));
const UserEditPage = lazy(() => import('src/pages/dashboard/user/edit'));
const BlogPostsPage = lazy(() => import('src/pages/dashboard/post/list'));
const BlogPostPage = lazy(() => import('src/pages/dashboard/post/details'));
const BlogNewPostPage = lazy(() => import('src/pages/dashboard/post/new'));
const BlogEditPostPage = lazy(() => import('src/pages/dashboard/post/edit'));
const JobDetailsPage = lazy(() => import('src/pages/dashboard/job/details'));
const JobListPage = lazy(() => import('src/pages/dashboard/job/list'));
const JobCreatePage = lazy(() => import('src/pages/dashboard/job/new'));
const JobEditPage = lazy(() => import('src/pages/dashboard/job/edit'));
const TourDetailsPage = lazy(() => import('src/pages/dashboard/tour/details'));
const TourListPage = lazy(() => import('src/pages/dashboard/tour/list'));
const TourCreatePage = lazy(() => import('src/pages/dashboard/tour/new'));
const TourEditPage = lazy(() => import('src/pages/dashboard/tour/edit'));
const FileManagerPage = lazy(() => import('src/pages/dashboard/file-manager'));
const ChatPage = lazy(() => import('src/pages/dashboard/chat'));
const MailPage = lazy(() => import('src/pages/dashboard/mail'));
const CalendarPage = lazy(() => import('src/pages/dashboard/calendar'));
const KanbanPage = lazy(() => import('src/pages/dashboard/kanban'));
const PermissionDeniedPage = lazy(() => import('src/pages/dashboard/permission'));
const ParamsPage = lazy(() => import('src/pages/dashboard/params'));
const BlankPage = lazy(() => import('src/pages/dashboard/blank'));

const CustomersPage = lazy(() => import('src/pages/dashboard/admin-routes/customers'));
const CustomerDetailsPage = lazy(() => import('src/pages/dashboard/admin-routes/customers-details'));
const PropertyOwnersPage = lazy(() => import('src/pages/dashboard/admin-routes/property-owners'));
const PropertyOwnersDetailsPage = lazy(() => import('src/pages/dashboard/admin-routes/property-owners-details'));
const DriversPage = lazy(() => import('src/pages/dashboard/admin-routes/drivers'));
const DriversDetailsPage = lazy(() => import('src/pages/dashboard/admin-routes/driver-details'));
const GroupsPage = lazy(() => import('src/pages/dashboard/admin-routes/groups'));
const PaymentsPage = lazy(() => import('src/pages/dashboard/admin-routes/payments-escrow'));
const VirtualCardsPage = lazy(() => import('src/pages/dashboard/admin-routes/bookings'));
const FundsPage = lazy(() => import('src/pages/dashboard/admin-routes/funds'));
const ReviewDisputesPage = lazy(() => import('src/pages/dashboard/admin-routes/reviews-disputes'));
const PaymentFailuresRefundsPage = lazy(() => import('src/pages/dashboard/admin-routes/payment-failures-refunds'));
const ComplianceRiskPage = lazy(() => import('src/pages/dashboard/admin-routes/compliance-risk'));
const NotificationsPage = lazy(() => import('src/pages/dashboard/admin-routes/notifications'));
const MarketingBannersPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/banners'));
const MarketingCouponsPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/coupons'));
const MarketingReferralsPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/referrals'));
const MarketingPushCampaignsPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/push-campaigns'));
const MarketingEmailCampaignsPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/email-campaigns'));
const MarketingFeaturedListingsPage = lazy(() => import('src/pages/dashboard/admin-routes/marketing/featured-listings'));
const FeeConfigurationPage = lazy(() => import('src/pages/dashboard/admin-routes/fee-configuration'));
const RevenueReportsPage = lazy(() => import('src/pages/dashboard/admin-routes/revenue-reports'));
const PayoutPage = lazy(() => import('src/pages/dashboard/admin-routes/payout'));
const AnalyticsPage = lazy(() => import('src/pages/dashboard/admin-routes/analytics'));
const CurrencyPage = lazy(() => import('src/pages/dashboard/admin-routes/currency'));
const AdminUsersPage = lazy(() => import('src/pages/dashboard/admin-routes/admin-users'));

const TermsPage = lazy(() => import('src/pages/dashboard/active-routes/terms'));
const AboutUsPage = lazy(() => import('src/pages/dashboard/active-routes/about'));
const PolicyPage = lazy(() => import('src/pages/dashboard/active-routes/policy'));
const SupportPage = lazy(() => import('src/pages/dashboard/active-routes/support'));
const FaqsPage = lazy(() => import('src/pages/dashboard/active-routes/faqs'));
const SamplePage = lazy(() => import('src/pages/dashboard/active-routes/sample'));

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const adminDashboardRoutes = [
  {
    path: 'admin-dashboard',
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <ProtectedRoute requiredPermission={[1]}>{layoutContent}</ProtectedRoute>,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'customers/:id', element: <CustomerDetailsPage /> },
      { path: 'property-owners', element: <PropertyOwnersPage /> },
      { path: 'property-owners/:id', element: <PropertyOwnersDetailsPage /> },
      { path: 'drivers', element: <DriversPage /> },
      { path: 'drivers/:id', element: <DriversDetailsPage /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'groups', element: <GroupsPage /> },
      { path: 'payments-escrow', element: <PaymentsPage /> },
      {
        path: 'bookings',
        children: [
          { element: <VirtualCardsPage />, index: true },
          { path: 'stay', element: <VirtualCardsPage /> },
          { path: 'car', element: <VirtualCardsPage /> },
          { path: 'combo', element: <VirtualCardsPage /> },
        ],
      },
      { path: 'reviews-disputes', element: <ReviewDisputesPage /> },
      { path: 'payment-failures-refunds', element: <PaymentFailuresRefundsPage /> },
      { path: 'notifications', element: <NotificationsPage /> },
      {
        path: 'marketing',
        children: [
          { element: <MarketingBannersPage />, index: true },
          { path: 'banners', element: <MarketingBannersPage /> },
          { path: 'coupons', element: <MarketingCouponsPage /> },
          { path: 'referrals', element: <MarketingReferralsPage /> },
          { path: 'push-campaigns', element: <MarketingPushCampaignsPage /> },
          { path: 'email-campaigns', element: <MarketingEmailCampaignsPage /> },
          { path: 'featured-listings', element: <MarketingFeaturedListingsPage /> },
        ],
      },

      {
        path: 'settings',
        children: [
          { element: <FaqsPage />, index: true },
          { path: 'faqs', element: <FaqsPage /> },
          { path: 'terms', element: <TermsPage /> },
          { path: 'privacy', element: <PolicyPage /> },
          { path: 'about', element: <AboutUsPage /> },
        ],
      },

      { path: 'profile', element: <UserAccountPage /> },
    ],
  },
];
