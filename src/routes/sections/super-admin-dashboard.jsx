import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

// import { AuthGuard } from 'src/auth/guard';
import ProtectedRoute from 'src/auth/guard/custom-auth-guard';

// ----------------------------------------------------------------------

// Overview
const IndexPage = lazy(() => import('src/pages/super-admin-dashboard'));
const OverviewEcommercePage = lazy(() => import('src/pages/super-admin-dashboard/ecommerce'));
const SystemHealthPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/system-health'));
const OverviewBankingPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/banking'));
const OverviewBookingPage = lazy(() => import('src/pages/super-admin-dashboard/booking'));
const OverviewFilePage = lazy(() => import('src/pages/super-admin-dashboard/file'));
const OverviewCoursePage = lazy(() => import('src/pages/super-admin-dashboard/course'));
// Product
const ProductDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/product/details'));
const ProductListPage = lazy(() => import('src/pages/super-admin-dashboard/product/list'));
const ProductCreatePage = lazy(() => import('src/pages/super-admin-dashboard/product/new'));
const ProductEditPage = lazy(() => import('src/pages/super-admin-dashboard/product/edit'));
// Order
const OrderListPage = lazy(() => import('src/pages/super-admin-dashboard/order/list'));
const OrderDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/order/details'));
// Invoice
const InvoiceListPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/list'));
const InvoiceDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/details'));
const InvoiceCreatePage = lazy(() => import('src/pages/super-admin-dashboard/invoice/new'));
const InvoiceEditPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/edit'));
// User
const UserProfilePage = lazy(() => import('src/pages/super-admin-dashboard/user/profile'));
const UserCardsPage = lazy(() => import('src/pages/super-admin-dashboard/user/cards'));
const UserListPage = lazy(() => import('src/pages/super-admin-dashboard/user/list'));
const UserAccountPage = lazy(() => import('src/pages/super-admin-dashboard/user/account'));
const UserCreatePage = lazy(() => import('src/pages/super-admin-dashboard/user/new'));
const UserEditPage = lazy(() => import('src/pages/super-admin-dashboard/user/edit'));
// Blog
const BlogPostsPage = lazy(() => import('src/pages/super-admin-dashboard/post/list'));
const BlogPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/details'));
const BlogNewPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/new'));
const BlogEditPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/edit'));
// Job
const JobDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/job/details'));
const JobListPage = lazy(() => import('src/pages/super-admin-dashboard/job/list'));
const JobCreatePage = lazy(() => import('src/pages/super-admin-dashboard/job/new'));
const JobEditPage = lazy(() => import('src/pages/super-admin-dashboard/job/edit'));
// Tour
const TourDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/tour/details'));
const TourListPage = lazy(() => import('src/pages/super-admin-dashboard/tour/list'));
const TourCreatePage = lazy(() => import('src/pages/super-admin-dashboard/tour/new'));
const TourEditPage = lazy(() => import('src/pages/super-admin-dashboard/tour/edit'));
// File manager
const FileManagerPage = lazy(() => import('src/pages/super-admin-dashboard/file-manager'));
// App
const ChatPage = lazy(() => import('src/pages/super-admin-dashboard/chat'));
const MailPage = lazy(() => import('src/pages/super-admin-dashboard/mail'));
const CalendarPage = lazy(() => import('src/pages/super-admin-dashboard/calendar'));
const KanbanPage = lazy(() => import('src/pages/super-admin-dashboard/kanban'));
// Test render page by role
const PermissionDeniedPage = lazy(() => import('src/pages/super-admin-dashboard/permission'));
// Blank page
const ParamsPage = lazy(() => import('src/pages/super-admin-dashboard/params'));
const BlankPage = lazy(() => import('src/pages/super-admin-dashboard/blank'));

const BackupsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/backups'));
const CustomerDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/customers-details'));
const PropertyOwnersPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/property-owners'));
const PropertyOwnersDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/property-owners-details'));
const DriversPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/drivers'));
const DriversDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/driver-details'));
const GroupsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/groups'));
const PayoutPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/payouts-authority'));
const CitiesPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/cities'));
const CityDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/cities-details'));
const FundsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/funds'));
const FeatureFlagsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/feature-flags'));
const PaymentFailuresRefundsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/payment-failures-refunds'));
const ComplianceRiskPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/compliance-risk'));
const NotificationsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/notifications'));
const AuditTrailPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/audit-trail'));
const ReconciliationPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/reconciliation'));
const CommissionMasterPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/commission-master'));
const AnalyticsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/analytics'));
const CurrencyPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/currency'));
const AdminUsersPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/admin-users'));
const AdminUserDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/admin-users-details'));
const IntegrationsPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/integrations'));

const TermsPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/terms'));
const AboutUsPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/about'));
const PolicyPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/policy'));
const SupportPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/support'));
const FaqsPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/faqs'));
const SamplePage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/sample'));
// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const superAdminDashboardRoutes = [
  {
    path: 'super-admin-dashboard',
    // element: CONFIG.auth.skip ? <>{layoutContent}</> : <>{layoutContent}</>,
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <ProtectedRoute requiredPermission={[2]}>{layoutContent}</ProtectedRoute>,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'backups', element: <BackupsPage /> },
      // { path: 'customers/:id', element: <CustomerDetailsPage /> },
      // { path: 'property-owners', element: <PropertyOwnersPage /> },
      // { path: 'property-owners/:id', element: <PropertyOwnersDetailsPage /> },
      // { path: 'drivers', element: <DriversPage /> },
      // { path: 'drivers/:id', element: <DriversDetailsPage /> },
      { path: 'support', element: <SupportPage /> },
      // { path: 'groups', element: <GroupsPage /> },
      { path: 'payout', element: <PayoutPage /> },
      {
        path: 'cities',
        element: <CitiesPage />,
      },
      { path: 'cities/:id', element: <CityDetailsPage /> },
      // { path: 'funds', element: <FundsPage /> },
      { path: 'feature-flags', element: <FeatureFlagsPage /> },
      // { path: 'payment-failures-refunds', element: <PaymentFailuresRefundsPage /> },
      // { path: 'compliance-risk', element: <ComplianceRiskPage /> },
      // { path: 'notifications', element: <NotificationsPage /> },
      { path: 'audit-trail', element: <AuditTrailPage /> },
      { path: 'reconciliation', element: <ReconciliationPage /> },
      { path: 'admin-users', element: <AdminUsersPage /> },
      { path: 'admin-users/:id', element: <AdminUserDetailsPage /> },
      { path: 'integrations', element: <IntegrationsPage /> },      
      { path: 'commission', element: <CommissionMasterPage /> },

      // { path: 'analytics', element: <AnalyticsPage /> },
      // { path: 'currency', element: <CurrencyPage /> },
      // { path: 'modes', element: <AnalyticsPage /> },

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

      // { path: 'sample', element: <SamplePage /> },
      // { path: 'admin-users', element: <AdminUsersPage /> },
      // { path: 'ecommerce', element: <OverviewEcommercePage /> },
      { path: 'system-health', element: <SystemHealthPage /> },
      // { path: 'banking', element: <OverviewBankingPage /> },
      // { path: 'booking', element: <OverviewBookingPage /> },
      // { path: 'file', element: <OverviewFilePage /> },
      // { path: 'course', element: <OverviewCoursePage /> },
      { path: 'profile', element: <UserAccountPage /> },

      // {
      //   path: 'user',
      //   children: [
      //     { element: <UserProfilePage />, index: true },
      //     { path: 'profile', element: <UserProfilePage /> },
      //     { path: 'cards', element: <UserCardsPage /> },
      //     { path: 'list', element: <UserListPage /> },
      //     { path: 'new', element: <UserCreatePage /> },
      //     { path: ':id/edit', element: <UserEditPage /> },
      //     { path: 'account', element: <UserAccountPage /> },
      //   ],
      // },
      // {
      //   path: 'product',
      //   children: [
      //     { element: <ProductListPage />, index: true },
      //     { path: 'list', element: <ProductListPage /> },
      //     { path: ':id', element: <ProductDetailsPage /> },
      //     { path: 'new', element: <ProductCreatePage /> },
      //     { path: ':id/edit', element: <ProductEditPage /> },
      //   ],
      // },
      // {
      //   path: 'order',
      //   children: [
      //     { element: <OrderListPage />, index: true },
      //     { path: 'list', element: <OrderListPage /> },
      //     { path: ':id', element: <OrderDetailsPage /> },
      //   ],
      // },
      // {
      //   path: 'invoice',
      //   children: [
      //     { element: <InvoiceListPage />, index: true },
      //     { path: 'list', element: <InvoiceListPage /> },
      //     { path: ':id', element: <InvoiceDetailsPage /> },
      //     { path: ':id/edit', element: <InvoiceEditPage /> },
      //     { path: 'new', element: <InvoiceCreatePage /> },
      //   ],
      // },
      // {
      //   path: 'post',
      //   children: [
      //     { element: <BlogPostsPage />, index: true },
      //     { path: 'list', element: <BlogPostsPage /> },
      //     { path: ':title', element: <BlogPostPage /> },
      //     { path: ':title/edit', element: <BlogEditPostPage /> },
      //     { path: 'new', element: <BlogNewPostPage /> },
      //   ],
      // },
      // {
      //   path: 'job',
      //   children: [
      //     { element: <JobListPage />, index: true },
      //     { path: 'list', element: <JobListPage /> },
      //     { path: ':id', element: <JobDetailsPage /> },
      //     { path: 'new', element: <JobCreatePage /> },
      //     { path: ':id/edit', element: <JobEditPage /> },
      //   ],
      // },
      // {
      //   path: 'tour',
      //   children: [
      //     { element: <TourListPage />, index: true },
      //     { path: 'list', element: <TourListPage /> },
      //     { path: ':id', element: <TourDetailsPage /> },
      //     { path: 'new', element: <TourCreatePage /> },
      //     { path: ':id/edit', element: <TourEditPage /> },
      //   ],
      // },
      // { path: 'file-manager', element: <FileManagerPage /> },
      // { path: 'mail', element: <MailPage /> },
      // { path: 'chat', element: <ChatPage /> },
      // { path: 'calendar', element: <CalendarPage /> },
      // { path: 'kanban', element: <KanbanPage /> },
      // { path: 'permission', element: <PermissionDeniedPage /> },
      // { path: 'params', element: <ParamsPage /> },
      // { path: 'blank', element: <BlankPage /> },
    ],
  },
];
