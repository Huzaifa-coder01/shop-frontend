export const CUSTOMER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  BANNED: 'banned',
};

export const KYC_STATUS = {
  VERIFIED: 'verified',
  PENDING: 'pending',
  REJECTED: 'rejected',
  NOT_STARTED: 'not_started',
};

export const BOOKING_STATUS = {
  COMPLETED: 'completed',
  CONFIRMED: 'confirmed',
  PENDING: 'pending',
  CANCELLED: 'cancelled',
};

export const PAYMENT_STATUS = {
  PAID: 'paid',
  PENDING: 'pending',
  REFUNDED: 'refunded',
  FAILED: 'failed',
};

export const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
};

export const RISK_LEVEL = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const CUSTOMER_KPIS = [
  {
    title: 'Total Customers',
    total: 12,
    percent: 8.4,
    icon: 'solar:users-group-rounded-bold',
    color: 'primary',
    format: 'number',
  },
  {
    title: 'Active Customers',
    total: 9,
    percent: 12.6,
    icon: 'solar:user-check-rounded-bold',
    color: 'success',
    format: 'number',
  },
  {
    title: 'Pending KYC',
    total: 3,
    percent: 4.2,
    icon: 'solar:shield-warning-bold',
    color: 'warning',
    format: 'number',
  },
  {
    title: 'High Risk',
    total: 4,
    percent: -2.8,
    icon: 'solar:danger-triangle-bold',
    color: 'error',
    format: 'number',
  },
];

export const USERS_DUMMY_DATA = [
  {
    _id: 'u001',
    name: 'James Malik',
    avatar: 'https://randomuser.me/api/portraits/men/40.jpg',
    email: 'james.malik@example.com',
    phone: '+44 7700 900123',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.VERIFIED,

    country: 'United Kingdom',
    city: 'Manchester',
    preferredCurrency: 'GBP',

    joinedAt: '2025-01-12T09:30:00.000Z',
    lastActive: '2026-08-28T15:42:00.000Z',

    walletBalance: 1250.5,
    totalSpent: 8420.3,
    totalBookings: 28,
    completedBookings: 24,
    cancelledBookings: 2,

    averageRating: 4.8,
    totalReviews: 14,

    riskLevel: RISK_LEVEL.LOW,
    riskScore: 12,

    identity: {
      legalName: 'James Robert Malik',
      dateOfBirth: '1992-04-18',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P12345678',
      submittedAt: '2025-01-13T10:00:00.000Z',
      reviewedAt: '2025-01-13T10:20:00.000Z',
      reviewedBy: 'Layla Ahmed',
      rejectionReason: null,

      documents: [
        {
          _id: 'doc001',
          type: 'Passport',
          name: 'passport-james-malik.pdf',
          status: 'verified',
          uploadedAt: '2025-01-13T09:45:00.000Z',
        },
        {
          _id: 'doc002',
          type: 'Proof of Address',
          name: 'address-proof.pdf',
          status: 'verified',
          uploadedAt: '2025-01-13T09:47:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking001',
        reference: 'BK-10001',
        service: 'Airport Transfer',
        provider: 'Manchester Airport Cars',
        date: '2026-08-20T10:00:00.000Z',
        amount: 85,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking002',
        reference: 'BK-10002',
        service: 'City Tour',
        provider: 'Manchester Tours',
        date: '2026-08-24T12:00:00.000Z',
        amount: 120,
        status: BOOKING_STATUS.CONFIRMED,
      },
      {
        _id: 'booking003',
        reference: 'BK-10003',
        service: 'Hotel Booking',
        provider: 'Grand Manchester Hotel',
        date: '2026-09-05T15:00:00.000Z',
        amount: 340,
        status: BOOKING_STATUS.PENDING,
      },
    ],

    payments: [
      {
        _id: 'payment001',
        reference: 'PAY-10001',
        booking: 'BK-10001',
        amount: 85,
        method: 'Visa •••• 4242',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-20T10:05:00.000Z',
      },
      {
        _id: 'payment002',
        reference: 'PAY-10002',
        booking: 'BK-10002',
        amount: 120,
        method: 'Visa •••• 4242',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-24T12:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review001',
        booking: 'BK-10001',
        rating: 5,
        comment: 'Excellent service and very professional.',
        date: '2026-08-21T10:00:00.000Z',
      },
      {
        _id: 'review002',
        booking: 'BK-09982',
        rating: 4,
        comment: 'Good overall experience.',
        date: '2026-08-10T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket001',
        reference: 'TKT-10001',
        subject: 'Payment issue',
        category: 'Payment',
        status: TICKET_STATUS.RESOLVED,
        priority: 'high',
        createdAt: '2026-08-18T10:00:00.000Z',
      },
      {
        _id: 'ticket002',
        reference: 'TKT-10002',
        subject: 'Booking modification',
        category: 'Booking',
        status: TICKET_STATUS.OPEN,
        priority: 'medium',
        createdAt: '2026-08-27T09:30:00.000Z',
      },
    ],

    riskFlags: [],

    activity: [
      {
        _id: 'activity001',
        type: 'booking',
        title: 'Booking completed',
        description: 'BK-10001 was completed successfully.',
        date: '2026-08-20T10:00:00.000Z',
      },
      {
        _id: 'activity002',
        type: 'payment',
        title: 'Payment received',
        description: 'Payment of £85 was received.',
        date: '2026-08-20T10:05:00.000Z',
      },
    ],
  },

  {
    _id: 'u002',
    name: 'Hassan Raza',
    avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
    email: 'hassan.raza@example.com',
    phone: '+44 7700 900456',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.PENDING,

    country: 'United Kingdom',
    city: 'London',
    preferredCurrency: 'GBP',

    joinedAt: '2025-02-20T11:10:00.000Z',
    lastActive: '2026-08-29T08:05:00.000Z',

    walletBalance: 340,
    totalSpent: 1980.4,
    totalBookings: 12,
    completedBookings: 9,
    cancelledBookings: 3,

    averageRating: 4.3,
    totalReviews: 7,

    riskLevel: RISK_LEVEL.MEDIUM,
    riskScore: 48,

    identity: {
      legalName: 'Hassan Raza',
      dateOfBirth: '1995-11-02',
      nationality: 'British',
      documentType: 'Driving Licence',
      documentNumber: 'DL-778899',
      submittedAt: '2026-08-28T09:00:00.000Z',
      reviewedAt: null,
      reviewedBy: null,
      rejectionReason: null,

      documents: [
        {
          _id: 'doc003',
          type: 'Driving Licence',
          name: 'driving-licence.pdf',
          status: 'pending',
          uploadedAt: '2026-08-28T08:50:00.000Z',
        },
        {
          _id: 'doc004',
          type: 'Proof of Address',
          name: 'address-proof.pdf',
          status: 'pending',
          uploadedAt: '2026-08-28T08:52:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking004',
        reference: 'BK-20001',
        service: 'Hotel Booking',
        provider: 'London Central Hotel',
        date: '2026-08-15T15:00:00.000Z',
        amount: 220,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking005',
        reference: 'BK-20002',
        service: 'Airport Transfer',
        provider: 'London Airport Cars',
        date: '2026-08-22T10:00:00.000Z',
        amount: 75,
        status: BOOKING_STATUS.CANCELLED,
      },
    ],

    payments: [
      {
        _id: 'payment003',
        reference: 'PAY-20001',
        booking: 'BK-20001',
        amount: 220,
        method: 'Mastercard •••• 5588',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-15T15:05:00.000Z',
      },
      {
        _id: 'payment004',
        reference: 'PAY-20002',
        booking: 'BK-20002',
        amount: 75,
        method: 'Mastercard •••• 5588',
        status: PAYMENT_STATUS.REFUNDED,
        date: '2026-08-22T10:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review003',
        booking: 'BK-20001',
        rating: 4,
        comment: 'Nice hotel and smooth experience.',
        date: '2026-08-16T10:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket003',
        reference: 'TKT-20001',
        subject: 'Refund request',
        category: 'Payment',
        status: TICKET_STATUS.IN_PROGRESS,
        priority: 'high',
        createdAt: '2026-08-23T10:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk001',
        type: 'repeat_cancellation',
        severity: 'medium',
        title: 'Multiple booking cancellations',
        description: 'Customer cancelled 3 bookings within the last 30 days.',
        createdAt: '2026-08-25T10:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [
      {
        _id: 'activity003',
        type: 'risk',
        title: 'Risk flag created',
        description: 'Multiple booking cancellations detected.',
        date: '2026-08-25T10:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u003',
    name: 'Fatima Noor',
    avatar: 'https://randomuser.me/api/portraits/women/40.jpg',
    email: 'fatima.noor@example.com',
    phone: '+44 7700 900789',

    status: CUSTOMER_STATUS.SUSPENDED,
    kycStatus: KYC_STATUS.REJECTED,

    country: 'United Kingdom',
    city: 'Birmingham',
    preferredCurrency: 'GBP',

    joinedAt: '2025-03-05T14:22:00.000Z',
    lastActive: '2026-08-18T19:15:00.000Z',

    walletBalance: 0,
    totalSpent: 210.75,
    totalBookings: 9,
    completedBookings: 4,
    cancelledBookings: 5,

    averageRating: 3.1,
    totalReviews: 5,

    riskLevel: RISK_LEVEL.HIGH,
    riskScore: 87,

    accountAction: {
      action: 'suspended',
      reason: 'Repeated cancellations and payment disputes.',
      date: '2026-08-20T11:00:00.000Z',
      performedBy: 'Admin',
    },

    identity: {
      legalName: 'Fatima Noor',
      dateOfBirth: null,
      nationality: null,
      documentType: 'Passport',
      documentNumber: 'P-123456',
      submittedAt: '2026-08-19T09:00:00.000Z',
      reviewedAt: '2026-08-20T11:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: 'Document could not be verified.',

      documents: [
        {
          _id: 'doc005',
          type: 'Passport',
          name: 'passport.pdf',
          status: 'rejected',
          uploadedAt: '2026-08-19T08:50:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking006',
        reference: 'BK-30001',
        service: 'Hotel Booking',
        provider: 'Birmingham Hotel',
        date: '2026-08-12T15:00:00.000Z',
        amount: 180,
        status: BOOKING_STATUS.CANCELLED,
      },
    ],

    payments: [
      {
        _id: 'payment005',
        reference: 'PAY-30001',
        booking: 'BK-30001',
        amount: 180,
        method: 'Visa •••• 1123',
        status: PAYMENT_STATUS.FAILED,
        date: '2026-08-12T15:05:00.000Z',
      },
    ],

    reviews: [],

    tickets: [
      {
        _id: 'ticket004',
        reference: 'TKT-30001',
        subject: 'Account suspension',
        category: 'Account',
        status: TICKET_STATUS.OPEN,
        priority: 'high',
        createdAt: '2026-08-21T10:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk002',
        type: 'chargeback',
        severity: 'high',
        title: 'Chargeback detected',
        description: 'Customer has disputed multiple transactions.',
        createdAt: '2026-08-18T10:00:00.000Z',
        status: 'open',
      },
      {
        _id: 'risk003',
        type: 'repeat_cancellation',
        severity: 'high',
        title: 'Repeated cancellations',
        description: 'Five cancelled bookings detected.',
        createdAt: '2026-08-19T10:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [
      {
        _id: 'activity004',
        type: 'account',
        title: 'Account suspended',
        description: 'Account suspended due to repeated cancellations and payment disputes.',
        date: '2026-08-20T11:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u004',
    name: 'Ahmed Khan',
    avatar: 'https://randomuser.me/api/portraits/men/43.jpg',
    email: 'ahmed.khan@example.com',
    phone: '+44 7700 900321',

    status: CUSTOMER_STATUS.BANNED,
    kycStatus: KYC_STATUS.REJECTED,

    country: 'United Kingdom',
    city: 'Leeds',
    preferredCurrency: 'GBP',

    joinedAt: '2024-11-01T08:00:00.000Z',
    lastActive: '2026-08-10T10:00:00.000Z',

    walletBalance: 5680.75,
    totalSpent: 24680.6,
    totalBookings: 46,
    completedBookings: 28,
    cancelledBookings: 18,

    averageRating: 2.9,
    totalReviews: 19,

    riskLevel: RISK_LEVEL.HIGH,
    riskScore: 96,

    accountAction: {
      action: 'banned',
      reason: 'Fraudulent payment activity and repeated chargebacks.',
      date: '2026-08-12T15:00:00.000Z',
      performedBy: 'Super Admin',
    },

    identity: {
      legalName: 'Ahmed Khan',
      dateOfBirth: '1988-09-30',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P99887766',
      submittedAt: '2026-08-01T12:30:00.000Z',
      reviewedAt: '2026-08-02T15:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: 'Identity verification failed.',

      documents: [
        {
          _id: 'doc006',
          type: 'Passport',
          name: 'passport-ahmed.pdf',
          status: 'rejected',
          uploadedAt: '2026-08-01T12:30:00.000Z',
        },
      ],
    },

    bookings: [],
    payments: [],
    reviews: [],
    tickets: [
      {
        _id: 'ticket005',
        reference: 'TKT-40001',
        subject: 'Account appeal',
        category: 'Account',
        status: TICKET_STATUS.OPEN,
        priority: 'high',
        createdAt: '2026-08-15T10:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk004',
        type: 'chargeback',
        severity: 'high',
        title: 'Multiple chargebacks',
        description: 'Multiple chargebacks were recorded against the account.',
        createdAt: '2026-08-05T10:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [],
  },

  {
    _id: 'u005',
    name: 'Sophie Williams',
    avatar: 'https://randomuser.me/api/portraits/women/41.jpg',
    email: 'sophie.williams@example.com',
    phone: '+44 7700 900654',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.VERIFIED,

    country: 'United Kingdom',
    city: 'Liverpool',
    preferredCurrency: 'GBP',

    joinedAt: '2025-04-14T10:15:00.000Z',
    lastActive: '2026-08-31T12:25:00.000Z',

    walletBalance: 840.75,
    totalSpent: 12450.8,
    totalBookings: 36,
    completedBookings: 34,
    cancelledBookings: 1,

    averageRating: 4.9,
    totalReviews: 22,

    riskLevel: RISK_LEVEL.LOW,
    riskScore: 6,

    identity: {
      legalName: 'Sophie Anne Williams',
      dateOfBirth: '1990-06-22',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P44556677',
      submittedAt: '2025-04-15T09:30:00.000Z',
      reviewedAt: '2025-04-15T10:15:00.000Z',
      reviewedBy: 'Layla Ahmed',
      rejectionReason: null,

      documents: [
        {
          _id: 'doc007',
          type: 'Passport',
          name: 'passport-sophie-williams.pdf',
          status: 'verified',
          uploadedAt: '2025-04-15T09:20:00.000Z',
        },
        {
          _id: 'doc008',
          type: 'Proof of Address',
          name: 'sophie-address-proof.pdf',
          status: 'verified',
          uploadedAt: '2025-04-15T09:25:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking007',
        reference: 'BK-50001',
        service: 'Hotel Booking',
        provider: 'Liverpool Waterfront Hotel',
        date: '2026-08-10T15:00:00.000Z',
        amount: 420,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking008',
        reference: 'BK-50002',
        service: 'City Tour',
        provider: 'Liverpool Heritage Tours',
        date: '2026-08-18T11:00:00.000Z',
        amount: 95,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking009',
        reference: 'BK-50003',
        service: 'Airport Transfer',
        provider: 'Liverpool Airport Cars',
        date: '2026-09-06T09:00:00.000Z',
        amount: 70,
        status: BOOKING_STATUS.CONFIRMED,
      },
    ],

    payments: [
      {
        _id: 'payment006',
        reference: 'PAY-50001',
        booking: 'BK-50001',
        amount: 420,
        method: 'Visa •••• 4242',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-10T15:05:00.000Z',
      },
      {
        _id: 'payment007',
        reference: 'PAY-50002',
        booking: 'BK-50002',
        amount: 95,
        method: 'Visa •••• 4242',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-18T11:05:00.000Z',
      },
      {
        _id: 'payment008',
        reference: 'PAY-50003',
        booking: 'BK-50003',
        amount: 70,
        method: 'Visa •••• 4242',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-29T09:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review004',
        booking: 'BK-50001',
        rating: 5,
        comment: 'Beautiful hotel and excellent customer service.',
        date: '2026-08-11T10:00:00.000Z',
      },
      {
        _id: 'review005',
        booking: 'BK-50002',
        rating: 5,
        comment: 'The tour was very well organised.',
        date: '2026-08-19T12:00:00.000Z',
      },
    ],

    tickets: [],

    riskFlags: [],

    activity: [
      {
        _id: 'activity005',
        type: 'booking',
        title: 'Booking completed',
        description: 'BK-50001 was completed successfully.',
        date: '2026-08-10T15:00:00.000Z',
      },
      {
        _id: 'activity006',
        type: 'review',
        title: 'Review submitted',
        description: 'Customer submitted a 5-star review.',
        date: '2026-08-19T12:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u006',
    name: 'Daniel Thompson',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    email: 'daniel.thompson@example.com',
    phone: '+44 7700 900876',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.NOT_STARTED,

    country: 'United Kingdom',
    city: 'Bristol',
    preferredCurrency: 'GBP',

    joinedAt: '2026-07-02T08:40:00.000Z',
    lastActive: '2026-08-30T09:15:00.000Z',

    walletBalance: 125,
    totalSpent: 640.5,
    totalBookings: 4,
    completedBookings: 2,
    cancelledBookings: 1,

    averageRating: 4.1,
    totalReviews: 2,

    riskLevel: RISK_LEVEL.LOW,
    riskScore: 19,

    identity: {
      legalName: null,
      dateOfBirth: null,
      nationality: null,
      documentType: null,
      documentNumber: null,
      submittedAt: null,
      reviewedAt: null,
      reviewedBy: null,
      rejectionReason: null,
      documents: [],
    },

    bookings: [
      {
        _id: 'booking010',
        reference: 'BK-60001',
        service: 'Airport Transfer',
        provider: 'Bristol Airport Cars',
        date: '2026-08-05T09:00:00.000Z',
        amount: 65,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking011',
        reference: 'BK-60002',
        service: 'Hotel Booking',
        provider: 'Bristol Harbour Hotel',
        date: '2026-08-25T15:00:00.000Z',
        amount: 320,
        status: BOOKING_STATUS.CONFIRMED,
      },
      {
        _id: 'booking012',
        reference: 'BK-60003',
        service: 'City Tour',
        provider: 'Bristol City Tours',
        date: '2026-09-08T11:00:00.000Z',
        amount: 85,
        status: BOOKING_STATUS.PENDING,
      },
    ],

    payments: [
      {
        _id: 'payment009',
        reference: 'PAY-60001',
        booking: 'BK-60001',
        amount: 65,
        method: 'Mastercard •••• 5588',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-05T09:05:00.000Z',
      },
      {
        _id: 'payment010',
        reference: 'PAY-60002',
        booking: 'BK-60002',
        amount: 320,
        method: 'Mastercard •••• 5588',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-25T15:05:00.000Z',
      },
      {
        _id: 'payment011',
        reference: 'PAY-60003',
        booking: 'BK-60003',
        amount: 85,
        method: 'Mastercard •••• 5588',
        status: PAYMENT_STATUS.PENDING,
        date: '2026-08-30T11:00:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review006',
        booking: 'BK-60001',
        rating: 4,
        comment: 'Reliable airport transfer.',
        date: '2026-08-06T10:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket006',
        reference: 'TKT-60001',
        subject: 'How do I complete KYC?',
        category: 'Verification',
        status: TICKET_STATUS.RESOLVED,
        priority: 'low',
        createdAt: '2026-08-20T09:00:00.000Z',
      },
    ],

    riskFlags: [],

    activity: [
      {
        _id: 'activity007',
        type: 'account',
        title: 'Customer account created',
        description: 'New customer registered successfully.',
        date: '2026-07-02T08:40:00.000Z',
      },
      {
        _id: 'activity008',
        type: 'booking',
        title: 'New booking created',
        description: 'BK-60003 is awaiting payment confirmation.',
        date: '2026-08-30T11:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u007',
    name: 'Emily Carter',
    avatar: 'https://randomuser.me/api/portraits/women/43.jpg',
    email: 'emily.carter@example.com',
    phone: '+44 7700 900543',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.VERIFIED,

    country: 'United Kingdom',
    city: 'Edinburgh',
    preferredCurrency: 'GBP',

    joinedAt: '2025-06-11T12:00:00.000Z',
    lastActive: '2026-08-31T14:42:00.000Z',

    walletBalance: 2140.2,
    totalSpent: 18650.75,
    totalBookings: 51,
    completedBookings: 49,
    cancelledBookings: 1,

    averageRating: 4.9,
    totalReviews: 31,

    riskLevel: RISK_LEVEL.LOW,
    riskScore: 4,

    identity: {
      legalName: 'Emily Rose Carter',
      dateOfBirth: '1989-12-08',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P66778899',
      submittedAt: '2025-06-12T09:10:00.000Z',
      reviewedAt: '2025-06-12T09:45:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,

      documents: [
        {
          _id: 'doc009',
          type: 'Passport',
          name: 'emily-passport.pdf',
          status: 'verified',
          uploadedAt: '2025-06-12T09:00:00.000Z',
        },
        {
          _id: 'doc010',
          type: 'Proof of Address',
          name: 'emily-address.pdf',
          status: 'verified',
          uploadedAt: '2025-06-12T09:05:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking013',
        reference: 'BK-70001',
        service: 'Luxury Hotel Booking',
        provider: 'Edinburgh Old Town Hotel',
        date: '2026-08-17T15:00:00.000Z',
        amount: 680,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking014',
        reference: 'BK-70002',
        service: 'Private City Tour',
        provider: 'Edinburgh Private Tours',
        date: '2026-08-19T10:00:00.000Z',
        amount: 250,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking015',
        reference: 'BK-70003',
        service: 'Airport Transfer',
        provider: 'Edinburgh Airport Cars',
        date: '2026-09-10T08:00:00.000Z',
        amount: 90,
        status: BOOKING_STATUS.CONFIRMED,
      },
    ],

    payments: [
      {
        _id: 'payment012',
        reference: 'PAY-70001',
        booking: 'BK-70001',
        amount: 680,
        method: 'Amex •••• 1007',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-17T15:05:00.000Z',
      },
      {
        _id: 'payment013',
        reference: 'PAY-70002',
        booking: 'BK-70002',
        amount: 250,
        method: 'Amex •••• 1007',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-19T10:05:00.000Z',
      },
      {
        _id: 'payment014',
        reference: 'PAY-70003',
        booking: 'BK-70003',
        amount: 90,
        method: 'Amex •••• 1007',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-29T08:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review007',
        booking: 'BK-70001',
        rating: 5,
        comment: 'Outstanding stay and service.',
        date: '2026-08-18T12:00:00.000Z',
      },
      {
        _id: 'review008',
        booking: 'BK-70002',
        rating: 5,
        comment: 'Fantastic private tour.',
        date: '2026-08-20T12:00:00.000Z',
      },
    ],

    tickets: [],

    riskFlags: [],

    activity: [
      {
        _id: 'activity009',
        type: 'payment',
        title: 'Payment completed',
        description: 'Payment of £680 was successfully processed.',
        date: '2026-08-17T15:05:00.000Z',
      },
      {
        _id: 'activity010',
        type: 'review',
        title: 'Positive review submitted',
        description: 'Customer submitted a 5-star review.',
        date: '2026-08-20T12:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u008',
    name: 'Oliver Brown',
    avatar: 'https://randomuser.me/api/portraits/men/46.jpg',
    email: 'oliver.brown@example.com',
    phone: '+44 7700 900765',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.PENDING,

    country: 'United Kingdom',
    city: 'Glasgow',
    preferredCurrency: 'GBP',

    joinedAt: '2026-01-18T10:30:00.000Z',
    lastActive: '2026-08-31T14:05:00.000Z',

    walletBalance: 90,
    totalSpent: 3420.4,
    totalBookings: 16,
    completedBookings: 11,
    cancelledBookings: 2,

    averageRating: 3.9,
    totalReviews: 8,

    riskLevel: RISK_LEVEL.MEDIUM,
    riskScore: 44,

    identity: {
      legalName: 'Oliver James Brown',
      dateOfBirth: '1994-05-19',
      nationality: 'British',
      documentType: 'Driving Licence',
      documentNumber: 'DL-889900',
      submittedAt: '2026-08-25T09:00:00.000Z',
      reviewedAt: null,
      reviewedBy: null,
      rejectionReason: null,

      documents: [
        {
          _id: 'doc011',
          type: 'Driving Licence',
          name: 'oliver-driving-licence.pdf',
          status: 'pending',
          uploadedAt: '2026-08-25T08:50:00.000Z',
        },
        {
          _id: 'doc012',
          type: 'Proof of Address',
          name: 'oliver-address.pdf',
          status: 'pending',
          uploadedAt: '2026-08-25T08:55:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking016',
        reference: 'BK-80001',
        service: 'Hotel Booking',
        provider: 'Glasgow Central Hotel',
        date: '2026-08-14T15:00:00.000Z',
        amount: 260,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking017',
        reference: 'BK-80002',
        service: 'Airport Transfer',
        provider: 'Glasgow Airport Cars',
        date: '2026-08-28T09:00:00.000Z',
        amount: 65,
        status: BOOKING_STATUS.CANCELLED,
      },
      {
        _id: 'booking018',
        reference: 'BK-80003',
        service: 'City Tour',
        provider: 'Glasgow City Tours',
        date: '2026-09-12T11:00:00.000Z',
        amount: 110,
        status: BOOKING_STATUS.PENDING,
      },
    ],

    payments: [
      {
        _id: 'payment015',
        reference: 'PAY-80001',
        booking: 'BK-80001',
        amount: 260,
        method: 'Visa •••• 9011',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-14T15:05:00.000Z',
      },
      {
        _id: 'payment016',
        reference: 'PAY-80002',
        booking: 'BK-80002',
        amount: 65,
        method: 'Visa •••• 9011',
        status: PAYMENT_STATUS.REFUNDED,
        date: '2026-08-28T09:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review009',
        booking: 'BK-80001',
        rating: 4,
        comment: 'Good location and comfortable stay.',
        date: '2026-08-15T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket007',
        reference: 'TKT-80001',
        subject: 'Refund not received',
        category: 'Payment',
        status: TICKET_STATUS.IN_PROGRESS,
        priority: 'medium',
        createdAt: '2026-08-29T10:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk005',
        type: 'repeat_cancellation',
        severity: 'medium',
        title: 'Booking cancellation pattern',
        description: 'Customer has cancelled multiple bookings recently.',
        createdAt: '2026-08-29T11:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [
      {
        _id: 'activity011',
        type: 'payment',
        title: 'Refund initiated',
        description: 'Refund for BK-80002 was initiated.',
        date: '2026-08-28T10:00:00.000Z',
      },
      {
        _id: 'activity012',
        type: 'support',
        title: 'Support ticket created',
        description: 'Customer reported a missing refund.',
        date: '2026-08-29T10:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u009',
    name: 'Grace Wilson',
    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
    email: 'grace.wilson@example.com',
    phone: '+44 7700 900987',

    status: CUSTOMER_STATUS.SUSPENDED,
    kycStatus: KYC_STATUS.VERIFIED,

    country: 'United Kingdom',
    city: 'Nottingham',
    preferredCurrency: 'GBP',

    joinedAt: '2026-02-08T09:15:00.000Z',
    lastActive: '2026-08-28T16:20:00.000Z',

    walletBalance: 420.5,
    totalSpent: 5680.9,
    totalBookings: 21,
    completedBookings: 13,
    cancelledBookings: 6,

    averageRating: 3.6,
    totalReviews: 9,

    riskLevel: RISK_LEVEL.HIGH,
    riskScore: 79,

    accountAction: {
      action: 'suspended',
      reason: 'Repeated booking cancellations and unresolved payment disputes.',
      date: '2026-08-27T10:30:00.000Z',
      performedBy: 'Admin',
    },

    identity: {
      legalName: 'Grace Elizabeth Wilson',
      dateOfBirth: '1991-07-27',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P33445566',
      submittedAt: '2026-02-09T09:10:00.000Z',
      reviewedAt: '2026-02-10T14:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,

      documents: [
        {
          _id: 'doc013',
          type: 'Passport',
          name: 'grace-passport.pdf',
          status: 'verified',
          uploadedAt: '2026-02-09T09:00:00.000Z',
        },
        {
          _id: 'doc014',
          type: 'Proof of Address',
          name: 'grace-address.pdf',
          status: 'verified',
          uploadedAt: '2026-02-09T09:05:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking019',
        reference: 'BK-90001',
        service: 'Hotel Booking',
        provider: 'Nottingham City Hotel',
        date: '2026-08-05T15:00:00.000Z',
        amount: 310,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking020',
        reference: 'BK-90002',
        service: 'Airport Transfer',
        provider: 'East Midlands Airport Cars',
        date: '2026-08-20T09:00:00.000Z',
        amount: 80,
        status: BOOKING_STATUS.CANCELLED,
      },
      {
        _id: 'booking021',
        reference: 'BK-90003',
        service: 'Hotel Booking',
        provider: 'Nottingham Riverside Hotel',
        date: '2026-08-26T15:00:00.000Z',
        amount: 450,
        status: BOOKING_STATUS.CANCELLED,
      },
    ],

    payments: [
      {
        _id: 'payment017',
        reference: 'PAY-90001',
        booking: 'BK-90001',
        amount: 310,
        method: 'Mastercard •••• 6677',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-05T15:05:00.000Z',
      },
      {
        _id: 'payment018',
        reference: 'PAY-90002',
        booking: 'BK-90002',
        amount: 80,
        method: 'Mastercard •••• 6677',
        status: PAYMENT_STATUS.REFUNDED,
        date: '2026-08-20T09:05:00.000Z',
      },
      {
        _id: 'payment019',
        reference: 'PAY-90003',
        booking: 'BK-90003',
        amount: 450,
        method: 'Mastercard •••• 6677',
        status: PAYMENT_STATUS.FAILED,
        date: '2026-08-26T15:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review010',
        booking: 'BK-90001',
        rating: 3,
        comment: 'The hotel was okay but could improve cleanliness.',
        date: '2026-08-06T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket008',
        reference: 'TKT-90001',
        subject: 'Account suspension appeal',
        category: 'Account',
        status: TICKET_STATUS.OPEN,
        priority: 'high',
        createdAt: '2026-08-28T09:00:00.000Z',
      },
      {
        _id: 'ticket009',
        reference: 'TKT-90002',
        subject: 'Failed payment',
        category: 'Payment',
        status: TICKET_STATUS.RESOLVED,
        priority: 'medium',
        createdAt: '2026-08-26T16:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk006',
        type: 'repeat_cancellation',
        severity: 'high',
        title: 'Repeated booking cancellations',
        description: 'Customer cancelled multiple bookings within a short period.',
        createdAt: '2026-08-26T17:00:00.000Z',
        status: 'open',
      },
      {
        _id: 'risk007',
        type: 'failed_payment',
        severity: 'medium',
        title: 'Failed payment attempt',
        description: 'Recent booking payment failed to process.',
        createdAt: '2026-08-26T17:05:00.000Z',
        status: 'resolved',
      },
    ],

    activity: [
      {
        _id: 'activity013',
        type: 'risk',
        title: 'Risk score increased',
        description: 'Customer risk score increased following repeated cancellations.',
        date: '2026-08-26T17:00:00.000Z',
      },
      {
        _id: 'activity014',
        type: 'account',
        title: 'Account suspended',
        description: 'Customer account was temporarily suspended.',
        date: '2026-08-27T10:30:00.000Z',
      },
    ],
  },

  {
    _id: 'u010',
    name: 'Michael Evans',
    avatar: 'https://randomuser.me/api/portraits/men/48.jpg',
    email: 'michael.evans@example.com',
    phone: '+44 7700 900112',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.REJECTED,

    country: 'United Kingdom',
    city: 'Sheffield',
    preferredCurrency: 'GBP',

    joinedAt: '2025-12-18T13:45:00.000Z',
    lastActive: '2026-08-21T07:40:00.000Z',

    walletBalance: 55,
    totalSpent: 2130.25,
    totalBookings: 14,
    completedBookings: 8,
    cancelledBookings: 4,

    averageRating: 3.2,
    totalReviews: 6,

    riskLevel: RISK_LEVEL.HIGH,
    riskScore: 83,

    identity: {
      legalName: 'Michael John Evans',
      dateOfBirth: '1985-02-11',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P11223344',
      submittedAt: '2026-08-19T09:10:00.000Z',
      reviewedAt: '2026-08-20T10:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: 'Identity document could not be verified.',

      documents: [
        {
          _id: 'doc015',
          type: 'Passport',
          name: 'michael-passport.pdf',
          status: 'rejected',
          uploadedAt: '2026-08-19T09:00:00.000Z',
        },
        {
          _id: 'doc016',
          type: 'Proof of Address',
          name: 'michael-address.pdf',
          status: 'pending',
          uploadedAt: '2026-08-19T09:05:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking022',
        reference: 'BK-10001',
        service: 'Hotel Booking',
        provider: 'Sheffield Central Hotel',
        date: '2026-08-10T15:00:00.000Z',
        amount: 280,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking023',
        reference: 'BK-10002',
        service: 'Airport Transfer',
        provider: 'Sheffield Airport Cars',
        date: '2026-08-16T09:00:00.000Z',
        amount: 70,
        status: BOOKING_STATUS.CANCELLED,
      },
      {
        _id: 'booking024',
        reference: 'BK-10003',
        service: 'Hotel Booking',
        provider: 'Sheffield Riverside Hotel',
        date: '2026-09-15T15:00:00.000Z',
        amount: 390,
        status: BOOKING_STATUS.PENDING,
      },
    ],

    payments: [
      {
        _id: 'payment020',
        reference: 'PAY-10001',
        booking: 'BK-10001',
        amount: 280,
        method: 'Visa •••• 7788',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-10T15:05:00.000Z',
      },
      {
        _id: 'payment021',
        reference: 'PAY-10002',
        booking: 'BK-10002',
        amount: 70,
        method: 'Visa •••• 7788',
        status: PAYMENT_STATUS.REFUNDED,
        date: '2026-08-16T09:05:00.000Z',
      },
      {
        _id: 'payment022',
        reference: 'PAY-10003',
        booking: 'BK-10003',
        amount: 390,
        method: 'Visa •••• 7788',
        status: PAYMENT_STATUS.PENDING,
        date: '2026-08-30T15:00:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review011',
        booking: 'BK-10001',
        rating: 3,
        comment: 'Average experience overall.',
        date: '2026-08-11T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket010',
        reference: 'TKT-10003',
        subject: 'KYC rejection appeal',
        category: 'Verification',
        status: TICKET_STATUS.IN_PROGRESS,
        priority: 'high',
        createdAt: '2026-08-21T09:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk008',
        type: 'kyc_rejection',
        severity: 'high',
        title: 'KYC verification failed',
        description: 'Submitted identity documentation could not be verified.',
        createdAt: '2026-08-20T10:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [
      {
        _id: 'activity015',
        type: 'verification',
        title: 'KYC rejected',
        description: 'Identity verification was rejected by compliance.',
        date: '2026-08-20T10:00:00.000Z',
      },
      {
        _id: 'activity016',
        type: 'support',
        title: 'KYC appeal submitted',
        description: 'Customer submitted an appeal regarding the KYC decision.',
        date: '2026-08-21T09:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u011',
    name: 'Aisha Rahman',
    avatar: 'https://randomuser.me/api/portraits/women/47.jpg',
    email: 'aisha.rahman@example.com',
    phone: '+44 7700 900234',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.VERIFIED,

    country: 'United Kingdom',
    city: 'London',
    preferredCurrency: 'GBP',

    joinedAt: '2025-08-04T10:20:00.000Z',
    lastActive: '2026-08-30T20:10:00.000Z',

    walletBalance: 675.4,
    totalSpent: 9320.15,
    totalBookings: 25,
    completedBookings: 23,
    cancelledBookings: 1,

    averageRating: 4.7,
    totalReviews: 17,

    riskLevel: RISK_LEVEL.LOW,
    riskScore: 9,

    identity: {
      legalName: 'Aisha Rahman',
      dateOfBirth: '1993-10-16',
      nationality: 'British',
      documentType: 'Passport',
      documentNumber: 'P55667788',
      submittedAt: '2025-08-05T09:00:00.000Z',
      reviewedAt: '2025-08-05T09:40:00.000Z',
      reviewedBy: 'Layla Ahmed',
      rejectionReason: null,

      documents: [
        {
          _id: 'doc017',
          type: 'Passport',
          name: 'aisha-passport.pdf',
          status: 'verified',
          uploadedAt: '2025-08-05T08:50:00.000Z',
        },
        {
          _id: 'doc018',
          type: 'Proof of Address',
          name: 'aisha-address.pdf',
          status: 'verified',
          uploadedAt: '2025-08-05T08:55:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking025',
        reference: 'BK-11001',
        service: 'Hotel Booking',
        provider: 'London Riverside Hotel',
        date: '2026-08-12T15:00:00.000Z',
        amount: 510,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking026',
        reference: 'BK-11002',
        service: 'City Tour',
        provider: 'London Heritage Tours',
        date: '2026-08-14T11:00:00.000Z',
        amount: 140,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking027',
        reference: 'BK-11003',
        service: 'Airport Transfer',
        provider: 'London Airport Cars',
        date: '2026-09-20T08:00:00.000Z',
        amount: 85,
        status: BOOKING_STATUS.CONFIRMED,
      },
    ],

    payments: [
      {
        _id: 'payment023',
        reference: 'PAY-11001',
        booking: 'BK-11001',
        amount: 510,
        method: 'Visa •••• 3344',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-12T15:05:00.000Z',
      },
      {
        _id: 'payment024',
        reference: 'PAY-11002',
        booking: 'BK-11002',
        amount: 140,
        method: 'Visa •••• 3344',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-14T11:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review012',
        booking: 'BK-11001',
        rating: 5,
        comment: 'Wonderful stay with excellent facilities.',
        date: '2026-08-13T12:00:00.000Z',
      },
      {
        _id: 'review013',
        booking: 'BK-11002',
        rating: 4,
        comment: 'Great tour and knowledgeable guide.',
        date: '2026-08-15T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket011',
        reference: 'TKT-11001',
        subject: 'Update booking dates',
        category: 'Booking',
        status: TICKET_STATUS.RESOLVED,
        priority: 'medium',
        createdAt: '2026-08-16T10:00:00.000Z',
      },
    ],

    riskFlags: [],

    activity: [
      {
        _id: 'activity017',
        type: 'booking',
        title: 'Booking completed',
        description: 'BK-11001 was completed successfully.',
        date: '2026-08-12T15:00:00.000Z',
      },
      {
        _id: 'activity018',
        type: 'support',
        title: 'Support ticket resolved',
        description: 'Booking date modification request was resolved.',
        date: '2026-08-17T10:00:00.000Z',
      },
    ],
  },

  {
    _id: 'u012',
    name: 'Ryan Cooper',
    avatar: 'https://randomuser.me/api/portraits/men/50.jpg',
    email: 'ryan.cooper@example.com',
    phone: '+44 7700 900345',

    status: CUSTOMER_STATUS.ACTIVE,
    kycStatus: KYC_STATUS.PENDING,

    country: 'United Kingdom',
    city: 'Manchester',
    preferredCurrency: 'GBP',

    joinedAt: '2026-05-22T14:00:00.000Z',
    lastActive: '2026-08-31T11:30:00.000Z',

    walletBalance: 300.25,
    totalSpent: 2750.6,
    totalBookings: 10,
    completedBookings: 6,
    cancelledBookings: 2,

    averageRating: 4.0,
    totalReviews: 4,

    riskLevel: RISK_LEVEL.MEDIUM,
    riskScore: 52,

    identity: {
      legalName: 'Ryan James Cooper',
      dateOfBirth: '1996-01-25',
      nationality: 'British',
      documentType: 'Driving Licence',
      documentNumber: 'DL-445566',
      submittedAt: '2026-08-30T09:00:00.000Z',
      reviewedAt: null,
      reviewedBy: null,
      rejectionReason: null,

      documents: [
        {
          _id: 'doc019',
          type: 'Driving Licence',
          name: 'ryan-driving-licence.pdf',
          status: 'pending',
          uploadedAt: '2026-08-30T08:50:00.000Z',
        },
      ],
    },

    bookings: [
      {
        _id: 'booking028',
        reference: 'BK-12001',
        service: 'Hotel Booking',
        provider: 'Manchester City Hotel',
        date: '2026-08-22T15:00:00.000Z',
        amount: 290,
        status: BOOKING_STATUS.COMPLETED,
      },
      {
        _id: 'booking029',
        reference: 'BK-12002',
        service: 'Airport Transfer',
        provider: 'Manchester Airport Cars',
        date: '2026-08-29T09:00:00.000Z',
        amount: 80,
        status: BOOKING_STATUS.CONFIRMED,
      },
      {
        _id: 'booking030',
        reference: 'BK-12003',
        service: 'City Tour',
        provider: 'Manchester Tours',
        date: '2026-09-18T11:00:00.000Z',
        amount: 125,
        status: BOOKING_STATUS.PENDING,
      },
      {
        _id: 'booking031',
        reference: 'BK-12004',
        service: 'Hotel Booking',
        provider: 'Manchester Riverside Hotel',
        date: '2026-08-10T15:00:00.000Z',
        amount: 210,
        status: BOOKING_STATUS.CANCELLED,
      },
    ],

    payments: [
      {
        _id: 'payment025',
        reference: 'PAY-12001',
        booking: 'BK-12001',
        amount: 290,
        method: 'Mastercard •••• 7781',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-22T15:05:00.000Z',
      },
      {
        _id: 'payment026',
        reference: 'PAY-12002',
        booking: 'BK-12002',
        amount: 80,
        method: 'Mastercard •••• 7781',
        status: PAYMENT_STATUS.PAID,
        date: '2026-08-29T09:05:00.000Z',
      },
      {
        _id: 'payment027',
        reference: 'PAY-12003',
        booking: 'BK-12003',
        amount: 125,
        method: 'Mastercard •••• 7781',
        status: PAYMENT_STATUS.PENDING,
        date: '2026-08-30T11:00:00.000Z',
      },
      {
        _id: 'payment028',
        reference: 'PAY-12004',
        booking: 'BK-12004',
        amount: 210,
        method: 'Mastercard •••• 7781',
        status: PAYMENT_STATUS.REFUNDED,
        date: '2026-08-10T15:05:00.000Z',
      },
    ],

    reviews: [
      {
        _id: 'review014',
        booking: 'BK-12001',
        rating: 4,
        comment: 'Comfortable stay and good location.',
        date: '2026-08-23T12:00:00.000Z',
      },
    ],

    tickets: [
      {
        _id: 'ticket012',
        reference: 'TKT-12001',
        subject: 'Payment verification',
        category: 'Payment',
        status: TICKET_STATUS.IN_PROGRESS,
        priority: 'medium',
        createdAt: '2026-08-30T12:00:00.000Z',
      },
      {
        _id: 'ticket013',
        reference: 'TKT-12002',
        subject: 'Booking cancellation',
        category: 'Booking',
        status: TICKET_STATUS.RESOLVED,
        priority: 'low',
        createdAt: '2026-08-11T10:00:00.000Z',
      },
    ],

    riskFlags: [
      {
        _id: 'risk009',
        type: 'pending_kyc',
        severity: 'medium',
        title: 'KYC verification pending',
        description: 'Customer has not completed the verification review process.',
        createdAt: '2026-08-30T09:00:00.000Z',
        status: 'open',
      },
    ],

    activity: [
      {
        _id: 'activity019',
        type: 'verification',
        title: 'KYC submitted',
        description: 'Customer submitted identity documents for verification.',
        date: '2026-08-30T09:00:00.000Z',
      },
      {
        _id: 'activity020',
        type: 'payment',
        title: 'Payment pending',
        description: 'Payment of £125 is awaiting confirmation.',
        date: '2026-08-30T11:00:00.000Z',
      },
      {
        _id: 'activity021',
        type: 'support',
        title: 'Payment ticket created',
        description: 'Customer contacted support regarding payment verification.',
        date: '2026-08-30T12:00:00.000Z',
      },
    ],
  },
];

export function getUserById(id) {
  return USERS_DUMMY_DATA.find((user) => user._id === id);
}