import { paramCase } from 'src/utils/change-case';

import { _id, _postTitles } from 'src/_mock/assets';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];

const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  AUTH: '/auth',
  AUTH_DEMO: '/auth-demo',
  DASHBOARD: '/dashboard',
  ADMIN_DASHBOARD: '/admin-dashboard',
  SUPER_ADMIN_DASHBOARD: '/super-admin-dashboard',
  ADMIN: '/admin',
};

// ----------------------------------------------------------------------

export const paths = {
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  pricing: '/pricing',
  payment: '/payment',
  about: '/about-us',
  contact: '/contact-us',
  faqs: '/faqs',
  page403: '/error/403',
  page404: '/error/404',
  page500: '/error/500',
  components: '/components',
  docs: 'https://docs.minimals.cc',
  changelog: 'https://docs.minimals.cc/changelog',
  zoneStore: 'https://mui.com/store/items/zone-landing-page/',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  freeUI: 'https://mui.com/store/items/minimal-dashboard-free/',
  figma: 'https://www.figma.com/design/cAPz4pYPtQEXivqe11EcDE/%5BPreview%5D-Minimal-Web.v6.0.0',
  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id) => `/product/${id}`,
    demo: { details: `/product/${MOCK_ID}` },
  },
  post: {
    root: `/post`,
    details: (title) => `/post/${paramCase(title)}`,
    demo: { details: `/post/${paramCase(MOCK_TITLE)}` },
  },
  // NEW INSAF CLOTH HOUSE - public store
  shop: {
    root: '/',
    products: '/products',
    product: (id) => `/products/${id}`,
    category: (slug) => `/${slug}`,
    cart: '/cart',
    checkout: '/checkout',
    orderConfirmation: (id) => `/order-confirmation/${id}`,
    wishlist: '/wishlist',
    trackOrder: '/track-order',
    search: (query) => (query ? `/search?q=${encodeURIComponent(query)}` : '/search'),
  },
  // NEW INSAF CLOTH HOUSE - admin panel
  admin: {
    root: ROOTS.ADMIN,
    products: {
      root: `${ROOTS.ADMIN}/products`,
      new: `${ROOTS.ADMIN}/products/new`,
      edit: (id) => `${ROOTS.ADMIN}/products/${id}/edit`,
    },
    categories: `${ROOTS.ADMIN}/categories`,
    collections: `${ROOTS.ADMIN}/collections`,
    orders: {
      root: `${ROOTS.ADMIN}/orders`,
      details: (id) => `${ROOTS.ADMIN}/orders/${id}`,
    },
    customers: {
      root: `${ROOTS.ADMIN}/customers`,
      details: (id) => `${ROOTS.ADMIN}/customers/${id}`,
    },
    coupons: `${ROOTS.ADMIN}/coupons`,
    homepage: `${ROOTS.ADMIN}/homepage`,
    banners: `${ROOTS.ADMIN}/banners`,
    reviews: `${ROOTS.ADMIN}/reviews`,
    reports: `${ROOTS.ADMIN}/reports`,
    settings: `${ROOTS.ADMIN}/settings`,
  },
  // AUTH
  auth: {
    amplify: {
      signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      verify: `${ROOTS.AUTH}/amplify/verify`,
      signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
    },
    jwt: {
      signIn: `${ROOTS.AUTH}/sign-in`,
      signUp: `${ROOTS.AUTH}/sign-up`,
      forgetPassword: `${ROOTS.AUTH}/forget-password`,
      verifyPassword: `${ROOTS.AUTH}/verify-password`,
      resetPassword: `${ROOTS.AUTH}/reset-password`,
    },
    firebase: {
      signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      verify: `${ROOTS.AUTH}/firebase/verify`,
      signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      verify: `${ROOTS.AUTH}/supabase/verify`,
      signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  authDemo: {
    split: {
      signIn: `${ROOTS.AUTH_DEMO}/split/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/split/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/split/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/split/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/split/verify`,
    },
    centered: {
      signIn: `${ROOTS.AUTH_DEMO}/centered/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/centered/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/centered/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/centered/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/centered/verify`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    mail: `${ROOTS.DASHBOARD}/mail`,
    chat: `${ROOTS.DASHBOARD}/chat`,
    blank: `${ROOTS.DASHBOARD}/blank`,
    kanban: `${ROOTS.DASHBOARD}/kanban`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
    fileManager: `${ROOTS.DASHBOARD}/file-manager`,
    permission: `${ROOTS.DASHBOARD}/permission`,
    sample: `${ROOTS.DASHBOARD}/sample`,
    wallets: `${ROOTS.DASHBOARD}/wallets`,
    transactions: `${ROOTS.DASHBOARD}/transactions`,
    income: `${ROOTS.DASHBOARD}/category/income`,
    expense: `${ROOTS.DASHBOARD}/category/expense`,
    profile: `${ROOTS.DASHBOARD}/profile`,
    // category: {
    //   app: `${ROOTS.DASHBOARD}/app`,
    //   income: `${ROOTS.DASHBOARD}/income`,
    //   expense: `${ROOTS.DASHBOARD}/expense`,
    // },

    general: {
      app: `${ROOTS.DASHBOARD}/app`,
      ecommerce: `${ROOTS.DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.DASHBOARD}/analytics`,
      banking: `${ROOTS.DASHBOARD}/banking`,
      booking: `${ROOTS.DASHBOARD}/booking`,
      file: `${ROOTS.DASHBOARD}/file`,
      course: `${ROOTS.DASHBOARD}/course`,
    },
    user: {
      root: `${ROOTS.DASHBOARD}/user`,
      new: `${ROOTS.DASHBOARD}/user/new`,
      list: `${ROOTS.DASHBOARD}/user/list`,
      pending: `${ROOTS.DASHBOARD}/user/pending-users`,
      cards: `${ROOTS.DASHBOARD}/user/cards`,
      profile: `${ROOTS.DASHBOARD}/user/profile`,
      account: `${ROOTS.DASHBOARD}/user/account`,
      edit: (id) => `${ROOTS.DASHBOARD}/user/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.DASHBOARD}/invoice`,
      new: `${ROOTS.DASHBOARD}/invoice/new`,
      details: (id) => `${ROOTS.DASHBOARD}/invoice/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.DASHBOARD}/post`,
      new: `${ROOTS.DASHBOARD}/post/new`,
      details: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}`,
      edit: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
    },
    order: {
      root: `${ROOTS.DASHBOARD}/order`,
      details: (id) => `${ROOTS.DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.DASHBOARD}/job`,
      new: `${ROOTS.DASHBOARD}/job/new`,
      details: (id) => `${ROOTS.DASHBOARD}/job/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `${ROOTS.DASHBOARD}/tour`,
      new: `${ROOTS.DASHBOARD}/tour/new`,
      details: (id) => `${ROOTS.DASHBOARD}/tour/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}/edit`,
      },
    },
  },
  // ADMIN DASHBOARD
  adminDashboard: {
    root: `${ROOTS.ADMIN_DASHBOARD}`,
    // mail: `${ROOTS.ADMIN_DASHBOARD}/mail`,
    // chat: `${ROOTS.ADMIN_DASHBOARD}/chat`,
    // blank: `${ROOTS.ADMIN_DASHBOARD}/blank`,
    // kanban: `${ROOTS.ADMIN_DASHBOARD}/kanban`,
    // calendar: `${ROOTS.ADMIN_DASHBOARD}/calendar`,
    // fileManager: `${ROOTS.ADMIN_DASHBOARD}/file-manager`,
    // permission: `${ROOTS.ADMIN_DASHBOARD}/permission`,
    profile: `${ROOTS.ADMIN_DASHBOARD}/profile`,

    customers: `${ROOTS.ADMIN_DASHBOARD}/customers`,
    customerDetails: (id) => `${ROOTS.ADMIN_DASHBOARD}/customers/${id}`,

    propertyOwners: `${ROOTS.ADMIN_DASHBOARD}/property-owners`,
    propertyOwnerDetails: (id) => `${ROOTS.ADMIN_DASHBOARD}/property-owners/${id}`,

    drivers: `${ROOTS.ADMIN_DASHBOARD}/drivers`,
    driverDetails: (id) => `${ROOTS.ADMIN_DASHBOARD}/drivers/${id}`,

    support: `${ROOTS.ADMIN_DASHBOARD}/support`,

    groups: `${ROOTS.ADMIN_DASHBOARD}/groups`,
    groupDetails: (id) => `${ROOTS.ADMIN_DASHBOARD}/groups/${id}`,
    payments: `${ROOTS.ADMIN_DASHBOARD}/payments-escrow`,
    bookings: `${ROOTS.ADMIN_DASHBOARD}/bookings`,
    funds: `${ROOTS.ADMIN_DASHBOARD}/funds`,
    reviewsDisputes: `${ROOTS.ADMIN_DASHBOARD}/reviews-disputes`,
    paymentFailuresRefunds: `${ROOTS.ADMIN_DASHBOARD}/payment-failures-refunds`,
    complianceRisk: `${ROOTS.ADMIN_DASHBOARD}/compliance-risk`,
    notifications: `${ROOTS.ADMIN_DASHBOARD}/notifications`,
    marketing: {
      root: `${ROOTS.ADMIN_DASHBOARD}/marketing`,
      banners: `${ROOTS.ADMIN_DASHBOARD}/marketing/banners`,
      coupons: `${ROOTS.ADMIN_DASHBOARD}/marketing/coupons`,
      referrals: `${ROOTS.ADMIN_DASHBOARD}/marketing/referrals`,
      pushCampaigns: `${ROOTS.ADMIN_DASHBOARD}/marketing/push-campaigns`,
      emailCampaigns: `${ROOTS.ADMIN_DASHBOARD}/marketing/email-campaigns`,
      featuredListings: `${ROOTS.ADMIN_DASHBOARD}/marketing/featured-listings`,
    },
    // // analytics: `${ROOTS.ADMIN_DASHBOARD}/analytics`,
    // // currency: `${ROOTS.ADMIN_DASHBOARD}/currency`,
    // // modes: `${ROOTS.ADMIN_DASHBOARD}/modes`,
    // adminUsers: `${ROOTS.ADMIN_DASHBOARD}/admin-users`,

    // feesRevenue: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/fees-revenue`,
    //   feeConfiguration: `${ROOTS.ADMIN_DASHBOARD}/fees-revenue/fee-configuration`,
    //   revenueReports: `${ROOTS.ADMIN_DASHBOARD}/fees-revenue/revenue-reports`,
    //   payout: `${ROOTS.ADMIN_DASHBOARD}/fees-revenue/payout`,
    // },

    settings: {
      root: `${ROOTS.ADMIN_DASHBOARD}/settings`,
      faqs: `${ROOTS.ADMIN_DASHBOARD}/settings/faqs`,
      terms: `${ROOTS.ADMIN_DASHBOARD}/settings/terms`,
      privacy: `${ROOTS.ADMIN_DASHBOARD}/settings/privacy`,
      about: `${ROOTS.ADMIN_DASHBOARD}/settings/about`,
    },

    // sample: `${ROOTS.ADMIN_DASHBOARD}/sample`,
    // general: {
    //   app: `${ROOTS.ADMIN_DASHBOARD}/app`,
    //   ecommerce: `${ROOTS.ADMIN_DASHBOARD}/ecommerce`,
    //   analytics: `${ROOTS.ADMIN_DASHBOARD}/analytics`,
    //   banking: `${ROOTS.ADMIN_DASHBOARD}/banking`,
    //   booking: `${ROOTS.ADMIN_DASHBOARD}/booking`,
    //   file: `${ROOTS.ADMIN_DASHBOARD}/file`,
    //   course: `${ROOTS.ADMIN_DASHBOARD}/course`,
    // },
    // user: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/user`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/user/new`,
    //   list: `${ROOTS.ADMIN_DASHBOARD}/user/list`,
    //   cards: `${ROOTS.ADMIN_DASHBOARD}/user/cards`,
    //   profile: `${ROOTS.ADMIN_DASHBOARD}/user/profile`,
    //   account: `${ROOTS.ADMIN_DASHBOARD}/user/account`,
    //   edit: (id) => `${ROOTS.ADMIN_DASHBOARD}/user/${id}/edit`,
    //   demo: {
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/user/${MOCK_ID}/edit`,
    //   },
    // },
    // product: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/product`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/product/new`,
    //   details: (id) => `${ROOTS.ADMIN_DASHBOARD}/product/${id}`,
    //   edit: (id) => `${ROOTS.ADMIN_DASHBOARD}/product/${id}/edit`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/product/${MOCK_ID}`,
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/product/${MOCK_ID}/edit`,
    //   },
    // },
    // invoice: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/invoice`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/invoice/new`,
    //   details: (id) => `${ROOTS.ADMIN_DASHBOARD}/invoice/${id}`,
    //   edit: (id) => `${ROOTS.ADMIN_DASHBOARD}/invoice/${id}/edit`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/invoice/${MOCK_ID}`,
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/invoice/${MOCK_ID}/edit`,
    //   },
    // },
    // post: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/post`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/post/new`,
    //   details: (title) => `${ROOTS.ADMIN_DASHBOARD}/post/${paramCase(title)}`,
    //   edit: (title) => `${ROOTS.ADMIN_DASHBOARD}/post/${paramCase(title)}/edit`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
    //   },
    // },
    // order: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/order`,
    //   details: (id) => `${ROOTS.ADMIN_DASHBOARD}/order/${id}`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/order/${MOCK_ID}`,
    //   },
    // },
    // job: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/job`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/job/new`,
    //   details: (id) => `${ROOTS.ADMIN_DASHBOARD}/job/${id}`,
    //   edit: (id) => `${ROOTS.ADMIN_DASHBOARD}/job/${id}/edit`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/job/${MOCK_ID}`,
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/job/${MOCK_ID}/edit`,
    //   },
    // },
    // tour: {
    //   root: `${ROOTS.ADMIN_DASHBOARD}/tour`,
    //   new: `${ROOTS.ADMIN_DASHBOARD}/tour/new`,
    //   details: (id) => `${ROOTS.ADMIN_DASHBOARD}/tour/${id}`,
    //   edit: (id) => `${ROOTS.ADMIN_DASHBOARD}/tour/${id}/edit`,
    //   demo: {
    //     details: `${ROOTS.ADMIN_DASHBOARD}/tour/${MOCK_ID}`,
    //     edit: `${ROOTS.ADMIN_DASHBOARD}/tour/${MOCK_ID}/edit`,
    //   },
    // },
  },
  // SUPER ADMIN DASHBOARD
  superAdminDashboard: {
    root: `${ROOTS.SUPER_ADMIN_DASHBOARD}`,
    // mail: `${ROOTS.SUPER_ADMIN_DASHBOARD}/mail`,
    // chat: `${ROOTS.SUPER_ADMIN_DASHBOARD}/chat`,
    // blank: `${ROOTS.SUPER_ADMIN_DASHBOARD}/blank`,
    // kanban: `${ROOTS.SUPER_ADMIN_DASHBOARD}/kanban`,
    // calendar: `${ROOTS.SUPER_ADMIN_DASHBOARD}/calendar`,
    // fileManager: `${ROOTS.SUPER_ADMIN_DASHBOARD}/file-manager`,
    // permission: `${ROOTS.SUPER_ADMIN_DASHBOARD}/permission`,
    profile: `${ROOTS.SUPER_ADMIN_DASHBOARD}/profile`,

    backups: `${ROOTS.SUPER_ADMIN_DASHBOARD}/backups`,
    customerDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/customers/${id}`,

    propertyOwners: `${ROOTS.SUPER_ADMIN_DASHBOARD}/property-owners`,
    propertyOwnerDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/property-owners/${id}`,

    drivers: `${ROOTS.SUPER_ADMIN_DASHBOARD}/drivers`,
    driverDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/drivers/${id}`,

    support: `${ROOTS.SUPER_ADMIN_DASHBOARD}/support`,
    
    groups: `${ROOTS.SUPER_ADMIN_DASHBOARD}/groups`,
    groupDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/groups/${id}`,
    payments: `${ROOTS.SUPER_ADMIN_DASHBOARD}/payments-escrow`,
    cities: `${ROOTS.SUPER_ADMIN_DASHBOARD}/cities`,
    cityDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/cities/${id}`,
    funds: `${ROOTS.SUPER_ADMIN_DASHBOARD}/funds`,
    featureFlags: `${ROOTS.SUPER_ADMIN_DASHBOARD}/feature-flags`,
    paymentFailuresRefunds: `${ROOTS.SUPER_ADMIN_DASHBOARD}/payment-failures-refunds`,
    complianceRisk: `${ROOTS.SUPER_ADMIN_DASHBOARD}/compliance-risk`,
    notifications: `${ROOTS.SUPER_ADMIN_DASHBOARD}/notifications`,
    reconciliation: `${ROOTS.SUPER_ADMIN_DASHBOARD}/reconciliation`,
    auditTrail: `${ROOTS.SUPER_ADMIN_DASHBOARD}/audit-trail`,
    systemHealth: `${ROOTS.SUPER_ADMIN_DASHBOARD}/system-health`,
    currency: `${ROOTS.SUPER_ADMIN_DASHBOARD}/currency`,
    modes: `${ROOTS.SUPER_ADMIN_DASHBOARD}/modes`,
    adminUsers: `${ROOTS.SUPER_ADMIN_DASHBOARD}/admin-users`,
    adminUserDetails: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/admin-users/${id}`,
    commission: `${ROOTS.SUPER_ADMIN_DASHBOARD}/commission`,
    payout: `${ROOTS.SUPER_ADMIN_DASHBOARD}/payout`,
    integrations: `${ROOTS.SUPER_ADMIN_DASHBOARD}/integrations`,

    feesRevenue: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/fees-revenue`,
      feeConfiguration: `${ROOTS.SUPER_ADMIN_DASHBOARD}/fees-revenue/fee-configuration`,
      revenueReports: `${ROOTS.SUPER_ADMIN_DASHBOARD}/fees-revenue/revenue-reports`,
      payout: `${ROOTS.SUPER_ADMIN_DASHBOARD}/fees-revenue/payout`,
    },

    settings: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/settings`,
      faqs: `${ROOTS.SUPER_ADMIN_DASHBOARD}/settings/faqs`,
      terms: `${ROOTS.SUPER_ADMIN_DASHBOARD}/settings/terms`,
      privacy: `${ROOTS.SUPER_ADMIN_DASHBOARD}/settings/privacy`,
      about: `${ROOTS.SUPER_ADMIN_DASHBOARD}/settings/about`,
    },

    sample: `${ROOTS.SUPER_ADMIN_DASHBOARD}/sample`,
    general: {
      app: `${ROOTS.SUPER_ADMIN_DASHBOARD}/app`,
      ecommerce: `${ROOTS.SUPER_ADMIN_DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.SUPER_ADMIN_DASHBOARD}/analytics`,
      banking: `${ROOTS.SUPER_ADMIN_DASHBOARD}/banking`,
      booking: `${ROOTS.SUPER_ADMIN_DASHBOARD}/booking`,
      file: `${ROOTS.SUPER_ADMIN_DASHBOARD}/file`,
      course: `${ROOTS.SUPER_ADMIN_DASHBOARD}/course`,
    },
    user: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/new`,
      list: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/list`,
      cards: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/cards`,
      profile: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/profile`,
      account: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/account`,
      edit: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/${id}/edit`,
      demo: {
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    product: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/product`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/product/new`,
      details: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/product/${id}`,
      edit: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice/new`,
      details: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice/${id}`,
      edit: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/post`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/post/new`,
      details: (title) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/post/${paramCase(title)}`,
      edit: (title) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
    },
    order: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/order`,
      details: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/job`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/job/new`,
      details: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/job/${id}`,
      edit: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour`,
      new: `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour/new`,
      details: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour/${id}`,
      edit: (id) => `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour/${MOCK_ID}`,
        edit: `${ROOTS.SUPER_ADMIN_DASHBOARD}/tour/${MOCK_ID}/edit`,
      },
    },
  },
};
