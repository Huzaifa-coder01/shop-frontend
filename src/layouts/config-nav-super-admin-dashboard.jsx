import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

// const icon = (name) => <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />;

const icon = (name) => <Iconify icon={name} />;

const ICONS = {
  dashboard: icon('solar:pie-chart-2-bold-duotone'),
  users: icon('solar:users-group-rounded-bold-duotone'),
  cars: icon('solar:bus-bold-duotone'),
  payments: icon('solar:wallet-money-bold'),
  reviews: icon('solar:chat-round-like-bold-duotone'),
  currency: icon('solar:dollar-minimalistic-bold-duotone'),
  virtualCards: icon('solar:card-bold-duotone'),
  property: icon('solar:buildings-2-bold-duotone'),
  bookings: icon('solar:calendar-bold-duotone'),
  paymentFailures: icon('solar:card-transfer-bold-duotone'),
  compliance: icon('solar:shield-check-bold-duotone'),
  notifications: icon('solar:bell-bold-duotone'),
  auditLog: icon('solar:clipboard-list-bold-duotone'),
  revenue: icon('uim:graph-bar'),
  admins: icon('solar:user-bold-duotone'),
  modes: icon('mdi:tune-vertical'),
  analytics: icon('at-icons:bar-graph'),
  content: icon('solar:documents-bold-duotone'),
  faqs: icon('solar:question-circle-bold-duotone'),
  support: icon('solar:headphones-round-sound-bold-duotone'),
  about: icon('solar:info-circle-bold-duotone'),
  privacy: icon('solar:shield-keyhole-bold-duotone'),
  terms: icon('solar:document-text-bold-duotone'),
  sample: icon('emojione-v1:page'),
  adminsRoles: icon('solar:shield-user-bold-duotone'),
  cities: icon('solar:city-bold-duotone'),
  commission: icon('solar:sale-bold-duotone'),
  payout: icon('solar:hand-money-bold-duotone'),
  reconciliation: icon('solar:bill-check-bold-duotone'),
  featureFlags: icon('solar:flag-bold-duotone'),
  integrations: icon('solar:plug-circle-bold-duotone'),
  systemHealth: icon('solar:heart-pulse-bold-duotone'),
  backups: icon('solar:cloud-storage-bold-duotone'),
};

// ----------------------------------------------------------------------

export const navDataSuperAdmin = [
  {
    subheader: 'CONTROL',
    items: [
      { title: 'Overview', path: paths.superAdminDashboard.root, icon: ICONS.dashboard },
      { title: 'Admins & Roles', path: paths.superAdminDashboard.adminUsers, icon: ICONS.adminsRoles },
      { title: 'Cities & Zones', path: paths.superAdminDashboard.cities, icon: ICONS.cities },
    ],
  },
  {
    subheader: 'MONEY',
    items: [
      { title: 'Commission Master', path: paths.superAdminDashboard.commission, icon: ICONS.commission },
      { title: 'Payout Authority', path: paths.superAdminDashboard.payout, icon: ICONS.payout },
      { title: 'Reconciliation', path: paths.superAdminDashboard.reconciliation, icon: ICONS.reconciliation },
      // { title: 'Car Owner & Drivers ', path: paths.superAdminDashboard.drivers, icon: ICONS.cars },
    ],
  },
  {
    subheader: 'PLATFORM',
    items: [
      { title: 'Feature Flags', path: paths.superAdminDashboard.featureFlags, icon: ICONS.featureFlags },
      { title: 'Integrations', path: paths.superAdminDashboard.integrations, icon: ICONS.integrations },
      { title: 'System Health', path: paths.superAdminDashboard.systemHealth, icon: ICONS.systemHealth },
      { title: 'Audit Trail', path: paths.superAdminDashboard.auditTrail, icon: ICONS.auditLog },
      { title: 'Backups', path: paths.superAdminDashboard.backups, icon: ICONS.backups },
    ],
  },
  // {
  //   subheader: 'Platform',
  //   items: [
  //     // { title: 'Payment Failures & Refunds', path: paths.superAdminDashboard.paymentFailuresRefunds, icon: ICONS.paymentFailures },
  //     { title: 'Notifications', path: paths.superAdminDashboard.notifications, icon: ICONS.notifications },
  //     // { title: 'Admin Users', path: paths.superAdminDashboard.adminUsers, icon: ICONS.admins },
  //     // {
  //     //   title: 'Fees & Revenue',
  //     //   path: paths.superAdminDashboard.feesRevenue.root,
  //     //   icon: ICONS.revenue,
  //     //   children: [
  //     //     { title: 'Fee Configuration', path: paths.superAdminDashboard.feesRevenue.feeConfiguration },
  //     //     { title: 'Revenue Reports', path: paths.superAdminDashboard.feesRevenue.revenueReports },
  //     //     { title: 'Payout', path: paths.superAdminDashboard.feesRevenue.payout },
  //     //   ],
  //     // },

  //     // TEMPORARY REMOVED UNTIL WE GET THE CURRENCY MANAGEMENT FEATURE ----------------------
  //     // { title: 'Currency', path: paths.superAdminDashboard.currency, icon: ICONS.currency },

  //     // { title: 'Sample', path: paths.superAdminDashboard.sample, icon: ICONS.sample },
  //     {
  //       title: 'Content',
  //       path: paths.superAdminDashboard.settings.root,
  //       icon: ICONS.content,
  //       children: [
  //         { title: "Faq's", path: paths.superAdminDashboard.settings.faqs },
  //         // { title: 'Support', path: paths.superAdminDashboard.settings.support },
  //         { title: 'Terms of Service', path: paths.superAdminDashboard.settings.terms },
  //         { title: 'Privacy Policy', path: paths.superAdminDashboard.settings.privacy },
  //         { title: 'About Us', path: paths.superAdminDashboard.settings.about },
  //       ],
  //     },
  //   ],
  // },
];
