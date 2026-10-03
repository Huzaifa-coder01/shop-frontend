import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import ProtectedRoute from 'src/auth/guard/custom-auth-guard';

const IndexPage = lazy(() => import('src/pages/super-admin-dashboard'));
const OverviewEcommercePage = lazy(() => import('src/pages/super-admin-dashboard/ecommerce'));
const SystemHealthPage = lazy(() => import('src/pages/super-admin-dashboard/admin-routes/system-health'));
const OverviewBankingPage = lazy(() => import('src/pages/super-admin-dashboard/active-routes/banking'));
const OverviewBookingPage = lazy(() => import('src/pages/super-admin-dashboard/booking'));
const OverviewFilePage = lazy(() => import('src/pages/super-admin-dashboard/file'));
const OverviewCoursePage = lazy(() => import('src/pages/super-admin-dashboard/course'));
const ProductDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/product/details'));
const ProductListPage = lazy(() => import('src/pages/super-admin-dashboard/product/list'));
const ProductCreatePage = lazy(() => import('src/pages/super-admin-dashboard/product/new'));
const ProductEditPage = lazy(() => import('src/pages/super-admin-dashboard/product/edit'));
const OrderListPage = lazy(() => import('src/pages/super-admin-dashboard/order/list'));
const OrderDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/order/details'));
const InvoiceListPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/list'));
const InvoiceDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/details'));
const InvoiceCreatePage = lazy(() => import('src/pages/super-admin-dashboard/invoice/new'));
const InvoiceEditPage = lazy(() => import('src/pages/super-admin-dashboard/invoice/edit'));
const UserProfilePage = lazy(() => import('src/pages/super-admin-dashboard/user/profile'));
const UserCardsPage = lazy(() => import('src/pages/super-admin-dashboard/user/cards'));
const UserListPage = lazy(() => import('src/pages/super-admin-dashboard/user/list'));
const UserAccountPage = lazy(() => import('src/pages/super-admin-dashboard/user/account'));
const UserCreatePage = lazy(() => import('src/pages/super-admin-dashboard/user/new'));
const UserEditPage = lazy(() => import('src/pages/super-admin-dashboard/user/edit'));
const BlogPostsPage = lazy(() => import('src/pages/super-admin-dashboard/post/list'));
const BlogPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/details'));
const BlogNewPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/new'));
const BlogEditPostPage = lazy(() => import('src/pages/super-admin-dashboard/post/edit'));
const JobDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/job/details'));
const JobListPage = lazy(() => import('src/pages/super-admin-dashboard/job/list'));
const JobCreatePage = lazy(() => import('src/pages/super-admin-dashboard/job/new'));
const JobEditPage = lazy(() => import('src/pages/super-admin-dashboard/job/edit'));
const TourDetailsPage = lazy(() => import('src/pages/super-admin-dashboard/tour/details'));
const TourListPage = lazy(() => import('src/pages/super-admin-dashboard/tour/list'));
const TourCreatePage = lazy(() => import('src/pages/super-admin-dashboard/tour/new'));
const TourEditPage = lazy(() => import('src/pages/super-admin-dashboard/tour/edit'));
const FileManagerPage = lazy(() => import('src/pages/super-admin-dashboard/file-manager'));
const ChatPage = lazy(() => import('src/pages/super-admin-dashboard/chat'));
const MailPage = lazy(() => import('src/pages/super-admin-dashboard/mail'));
const CalendarPage = lazy(() => import('src/pages/super-admin-dashboard/calendar'));
const KanbanPage = lazy(() => import('src/pages/super-admin-dashboard/kanban'));
const PermissionDeniedPage = lazy(() => import('src/pages/super-admin-dashboard/permission'));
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
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <ProtectedRoute requiredPermission={[2]}>{layoutContent}</ProtectedRoute>,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'backups', element: <BackupsPage /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'payout', element: <PayoutPage /> },
      {
        path: 'cities',
        element: <CitiesPage />,
      },
      { path: 'cities/:id', element: <CityDetailsPage /> },
      { path: 'feature-flags', element: <FeatureFlagsPage /> },
      { path: 'audit-trail', element: <AuditTrailPage /> },
      { path: 'reconciliation', element: <ReconciliationPage /> },
      { path: 'admin-users', element: <AdminUsersPage /> },
      { path: 'admin-users/:id', element: <AdminUserDetailsPage /> },
      { path: 'integrations', element: <IntegrationsPage /> },      
      { path: 'commission', element: <CommissionMasterPage /> },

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

      { path: 'system-health', element: <SystemHealthPage /> },
      { path: 'profile', element: <UserAccountPage /> },
    ],
  },
];
