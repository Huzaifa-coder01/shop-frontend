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
  marketing: icon('solar:chart-square-bold-duotone'),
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
};

// ----------------------------------------------------------------------

export const navDataAdmin = [
  {
    subheader: 'Overview',
    items: [
      { title: 'Dashboard', path: paths.adminDashboard.root, icon: ICONS.dashboard },
      // { title: 'Analytics', path: paths.adminDashboard.analytics, icon: ICONS.analytics },
    ],
  },
  {
    subheader: 'People',
    items: [
      { title: 'Customer', path: paths.adminDashboard.customers, icon: ICONS.users },
      { title: 'Property Owners', path: paths.adminDashboard.propertyOwners, icon: ICONS.property },
      { title: 'Car Owner & Drivers ', path: paths.adminDashboard.drivers, icon: ICONS.cars },
    ],
  },
  {
    subheader: 'Operations',
    items: [
      // { title: 'Virtual Cards', path: paths.adminDashboard.virtualCards, icon: ICONS.virtualCards },
      { title: 'Bookings', path: paths.adminDashboard.bookings, icon: ICONS.bookings },
      { title: 'Payments & Escrow', path: paths.adminDashboard.payments, icon: ICONS.payments },
      { title: 'Reviews & Disputes', path: paths.adminDashboard.reviewsDisputes, icon: ICONS.reviews },
      { title: 'Support Tickets', path: paths.adminDashboard.support, icon: ICONS.compliance },
    ],
  },
  {
    subheader: 'Platform',
    items: [
      // { title: 'Payment Failures & Refunds', path: paths.adminDashboard.paymentFailuresRefunds, icon: ICONS.paymentFailures },
      {
        title: 'Marketing',
        path: paths.adminDashboard.marketing.root,
        icon: ICONS.marketing,
        children: [
          { title: 'Banners & Promotions', path: paths.adminDashboard.marketing.banners },
          { title: 'Coupons & Discounts', path: paths.adminDashboard.marketing.coupons },
          { title: 'Referral Programme', path: paths.adminDashboard.marketing.referrals },
          { title: 'Push Campaigns', path: paths.adminDashboard.marketing.pushCampaigns },
          { title: 'Email Campaigns', path: paths.adminDashboard.marketing.emailCampaigns },
          { title: 'Featured Listings', path: paths.adminDashboard.marketing.featuredListings },
        ],
      },
      { title: 'Notifications', path: paths.adminDashboard.notifications, icon: ICONS.notifications },
      // { title: 'Admin Users', path: paths.adminDashboard.adminUsers, icon: ICONS.admins },
      // {
      //   title: 'Fees & Revenue',
      //   path: paths.adminDashboard.feesRevenue.root,
      //   icon: ICONS.revenue,
      //   children: [
      //     { title: 'Fee Configuration', path: paths.adminDashboard.feesRevenue.feeConfiguration },
      //     { title: 'Revenue Reports', path: paths.adminDashboard.feesRevenue.revenueReports },
      //     { title: 'Payout', path: paths.adminDashboard.feesRevenue.payout },
      //   ],
      // },

      // TEMPORARY REMOVED UNTIL WE GET THE CURRENCY MANAGEMENT FEATURE ----------------------
      // { title: 'Currency', path: paths.adminDashboard.currency, icon: ICONS.currency },

      // { title: 'Modes', path: paths.adminDashboard.adminUsers, icon: ICONS.modes },
      // { title: 'Sample', path: paths.adminDashboard.sample, icon: ICONS.sample },
      {
        title: 'Content',
        path: paths.adminDashboard.settings.root,
        icon: ICONS.content,
        children: [
          { title: "Faq's", path: paths.adminDashboard.settings.faqs },
          // { title: 'Support', path: paths.adminDashboard.settings.support },
          { title: 'Terms of Service', path: paths.adminDashboard.settings.terms },
          { title: 'Privacy Policy', path: paths.adminDashboard.settings.privacy },
          { title: 'About Us', path: paths.adminDashboard.settings.about },
        ],
      },
    ],
  },
];
