// ----------------------------------------------------------------------
// OWNER STATUS
// ----------------------------------------------------------------------

export const OWNER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  BLOCKED: 'blocked',
};

// ----------------------------------------------------------------------
// VERIFICATION STATUS
// ----------------------------------------------------------------------

export const VERIFICATION_STATUS = {
  VERIFIED: 'verified',
  PENDING: 'pending',
  REJECTED: 'rejected',
  CHANGES_REQUESTED: 'changes_requested',
  NOT_STARTED: 'not_started',
};

// ----------------------------------------------------------------------
// PROPERTY STATUS
// ----------------------------------------------------------------------

export const PROPERTY_STATUS = {
  APPROVED: 'approved',
  PENDING: 'pending',
  REJECTED: 'rejected',
  CHANGES_REQUESTED: 'changes_requested',
  UNPUBLISHED: 'unpublished',
};

// ----------------------------------------------------------------------
// PAYOUT STATUS
// ----------------------------------------------------------------------

export const PAYOUT_STATUS = {
  ACTIVE: 'active',
  PENDING: 'pending',
  UNDER_REVIEW: 'under_review',
  RESTRICTED: 'restricted',
  NOT_CONFIGURED: 'not_configured',
};

// ----------------------------------------------------------------------
// QUALITY LEVEL
// ----------------------------------------------------------------------

export const QUALITY_LEVEL = {
  EXCELLENT: 'excellent',
  GOOD: 'good',
  AVERAGE: 'average',
  POOR: 'poor',
};

// ----------------------------------------------------------------------
// DOCUMENT STATUS
// ----------------------------------------------------------------------

export const DOCUMENT_STATUS = {
  VERIFIED: 'verified',
  PENDING: 'pending',
  REJECTED: 'rejected',
};

// ----------------------------------------------------------------------
// PROPERTY CATEGORIES
// ----------------------------------------------------------------------

export const PROPERTY_CATEGORIES = {
  APARTMENT: 'apartment',
  HOUSE: 'house',
  VILLA: 'villa',
  STUDIO: 'studio',
  TOWNHOUSE: 'townhouse',
  PENTHOUSE: 'penthouse',
};

// ----------------------------------------------------------------------
// PROPERTY OWNER MOCK DATA
// ----------------------------------------------------------------------

export const PROPERTY_OWNER_KPIS = [
  {
    title: 'Total Owners',
    total: 10,
    percent: 8.4,
    icon: 'solar:users-group-rounded-bold',
    color: 'primary',
    format: 'number',
  },
  {
    title: 'Pending Verification',
    total: 1,
    percent: -12.5,
    icon: 'solar:shield-warning-bold',
    color: 'warning',
    format: 'number',
  },
  {
    title: 'Properties',
    total: 12,
    percent: 10.2,
    icon: 'solar:buildings-2-bold',
    color: 'info',
    format: 'number',
  },
  {
    title: 'Total Earnings',
    total: 412684.85,
    percent: 16.8,
    icon: 'solar:wallet-money-bold',
    color: 'success',
    format: 'currency',
  },
  {
    title: 'Pending Properties',
    total: 1,
    percent: -20,
    icon: 'solar:hourglass-line-duotone',
    color: 'warning',
    format: 'number',
  },
  {
    title: 'Payout Issues',
    total: 5,
    percent: -8.3,
    icon: 'solar:danger-triangle-bold',
    color: 'error',
    format: 'number',
  },
  {
    title: 'Average Listing Quality',
    total: 73,
    percent: 4.6,
    icon: 'solar:star-bold',
    color: 'secondary',
    format: 'number',
  },
];

export const PROPERTY_OWNERS_DUMMY_DATA = [
  {
    _id: 'owner001',

    name: 'James Malik',

    avatar: 'https://randomuser.me/api/portraits/men/40.jpg',

    email: 'james.malik@example.com',

    phone: '+44 7700 900123',

    status: OWNER_STATUS.ACTIVE,

    city: 'Manchester',

    country: 'United Kingdom',

    joinedAt: '2025-01-12T09:30:00.000Z',

    lastActive: '2026-08-30T15:42:00.000Z',

    // --------------------------------------------------------------
    // PERFORMANCE
    // --------------------------------------------------------------

    performance: {
      averageRating: 4.8,

      responseRate: 96,

      responseTime: '18 min',

      bookingAcceptanceRate: 94,

      cancellationRate: 2.1,

      occupancyRate: 87,

      totalBookings: 128,

      completedBookings: 121,
    },

    // --------------------------------------------------------------
    // PAYOUT
    // --------------------------------------------------------------

    payout: {
      status: PAYOUT_STATUS.ACTIVE,

      accountName: 'James Robert Malik',

      bankName: 'Barclays',

      accountLast4: '4821',

      currency: 'GBP',

      totalEarned: 84250.5,

      pendingAmount: 1240.5,

      nextPayout: '2026-09-05T10:00:00.000Z',

      lastPayout: '2026-08-29T10:00:00.000Z',
    },

    // --------------------------------------------------------------
    // VERIFICATION
    // --------------------------------------------------------------

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,

      legalName: 'James Robert Malik',

      dateOfBirth: '1992-04-18',

      nationality: 'British',

      identityDocument: {
        type: 'Passport',

        number: 'P12345678',

        status: DOCUMENT_STATUS.VERIFIED,

        uploadedAt: '2025-01-13T09:45:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',

        name: 'manchester-property-deed.pdf',

        status: DOCUMENT_STATUS.VERIFIED,

        uploadedAt: '2025-01-13T09:50:00.000Z',
      },

      submittedAt: '2025-01-13T10:00:00.000Z',

      reviewedAt: '2025-01-13T10:20:00.000Z',

      reviewedBy: 'Compliance Admin',

      rejectionReason: null,
    },

    // --------------------------------------------------------------
    // PROPERTIES
    // --------------------------------------------------------------

    properties: [
      {
        _id: 'property001',

        title: 'Luxury Manchester City Apartment',

        category: PROPERTY_CATEGORIES.APARTMENT,

        city: 'Manchester',

        status: PROPERTY_STATUS.APPROVED,

        featured: true,

        promoted: true,

        pricePerNight: 185,

        bookings: 68,

        earnings: 28450,

        rating: 4.9,

        quality: {
          score: 96,

          level: QUALITY_LEVEL.EXCELLENT,

          photoCount: 24,

          descriptionLength: 1240,

          responseRate: 98,
        },

        amenities: ['Wi-Fi', 'Parking', 'Air Conditioning', 'Kitchen', 'TV', 'Gym'],

        images: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea'],

        approval: {
          submittedAt: '2026-07-10T09:00:00.000Z',

          approvedAt: '2026-07-11T11:30:00.000Z',

          approvedBy: 'Admin User',

          rejectionReason: null,

          adminNote: 'Listing meets all quality requirements.',
        },

        changeHistory: [
          {
            _id: 'change001',

            field: 'description',

            oldValue: 'Modern apartment in Manchester.',

            newValue: 'Luxury city-centre apartment with premium facilities.',

            changedBy: 'Admin User',

            changedAt: '2026-08-15T10:00:00.000Z',
          },
        ],
      },

      {
        _id: 'property002',

        title: 'Modern Manchester Townhouse',

        category: PROPERTY_CATEGORIES.TOWNHOUSE,

        city: 'Manchester',

        status: PROPERTY_STATUS.APPROVED,

        featured: false,

        promoted: false,

        pricePerNight: 220,

        bookings: 42,

        earnings: 18420,

        rating: 4.6,

        quality: {
          score: 82,

          level: QUALITY_LEVEL.GOOD,

          photoCount: 14,

          descriptionLength: 740,

          responseRate: 91,
        },

        amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'Washing Machine', 'Garden'],

        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c'],

        approval: {
          submittedAt: '2026-06-12T09:00:00.000Z',

          approvedAt: '2026-06-13T11:30:00.000Z',

          approvedBy: 'Admin User',

          rejectionReason: null,

          adminNote: null,
        },

        changeHistory: [],
      },
    ],

    // --------------------------------------------------------------
    // CALENDAR OVERRIDES
    // --------------------------------------------------------------

    calendarOverrides: [
      {
        _id: 'override001',

        propertyId: 'property001',

        type: 'maintenance',

        startDate: '2026-09-10',

        endDate: '2026-09-12',

        reason: 'Annual maintenance',

        createdBy: 'Admin User',

        createdAt: '2026-08-25T10:00:00.000Z',
      },
    ],

    // --------------------------------------------------------------
    // RISK / ADMIN NOTES
    // --------------------------------------------------------------

    adminNotes: [
      {
        _id: 'note001',

        text: 'Owner has maintained excellent property quality.',

        createdBy: 'Admin User',

        createdAt: '2026-08-20T10:00:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 2
  // ==================================================================

  {
    _id: 'owner002',

    name: 'Hassan Raza',

    avatar: 'https://randomuser.me/api/portraits/men/41.jpg',

    email: 'hassan.raza@example.com',

    phone: '+44 7700 900456',

    status: OWNER_STATUS.ACTIVE,

    city: 'London',

    country: 'United Kingdom',

    joinedAt: '2025-02-20T11:10:00.000Z',

    lastActive: '2026-08-29T08:05:00.000Z',

    performance: {
      averageRating: 4.3,

      responseRate: 78,

      responseTime: '2 hr 12 min',

      bookingAcceptanceRate: 81,

      cancellationRate: 8.4,

      occupancyRate: 64,

      totalBookings: 74,

      completedBookings: 68,
    },

    payout: {
      status: PAYOUT_STATUS.PENDING,

      accountName: 'Hassan Raza',

      bankName: null,

      accountLast4: null,

      currency: 'GBP',

      totalEarned: 32450.4,

      pendingAmount: 4200,

      nextPayout: null,

      lastPayout: '2026-08-20T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.PENDING,

      legalName: 'Hassan Raza',

      dateOfBirth: '1995-11-02',

      nationality: 'British',

      identityDocument: {
        type: 'Driving Licence',

        number: 'DL-778899',

        status: DOCUMENT_STATUS.PENDING,

        uploadedAt: '2026-08-28T08:50:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Ownership Certificate',

        name: 'ownership-certificate.pdf',

        status: DOCUMENT_STATUS.PENDING,

        uploadedAt: '2026-08-28T08:55:00.000Z',
      },

      submittedAt: '2026-08-28T09:00:00.000Z',

      reviewedAt: null,

      reviewedBy: null,

      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property003',

        title: 'Central London Luxury Flat',

        category: PROPERTY_CATEGORIES.APARTMENT,

        city: 'London',

        status: PROPERTY_STATUS.PENDING,

        featured: false,

        promoted: false,

        pricePerNight: 290,

        bookings: 0,

        earnings: 0,

        rating: 0,

        quality: {
          score: 68,

          level: QUALITY_LEVEL.AVERAGE,

          photoCount: 7,

          descriptionLength: 420,

          responseRate: 78,
        },

        amenities: ['Wi-Fi', 'Kitchen', 'Air Conditioning'],

        images: ['https://images.unsplash.com/photo-1600607688969-a5bfcd646154'],

        approval: {
          submittedAt: '2026-08-29T09:00:00.000Z',

          approvedAt: null,

          approvedBy: null,

          rejectionReason: null,

          adminNote: null,
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [],

    adminNotes: [],
  },

  // ==================================================================
  // OWNER 3
  // ==================================================================

  {
    _id: 'owner003',

    name: 'Fatima Noor',

    avatar: 'https://randomuser.me/api/portraits/women/40.jpg',

    email: 'fatima.noor@example.com',

    phone: '+44 7700 900789',

    status: OWNER_STATUS.SUSPENDED,

    city: 'Birmingham',

    country: 'United Kingdom',

    joinedAt: '2025-03-05T14:22:00.000Z',

    lastActive: '2026-08-18T19:15:00.000Z',

    performance: {
      averageRating: 3.4,

      responseRate: 54,

      responseTime: '6 hr 40 min',

      bookingAcceptanceRate: 61,

      cancellationRate: 18.2,

      occupancyRate: 42,

      totalBookings: 39,

      completedBookings: 29,
    },

    payout: {
      status: PAYOUT_STATUS.RESTRICTED,

      accountName: 'Fatima Noor',

      bankName: 'HSBC',

      accountLast4: '9012',

      currency: 'GBP',

      totalEarned: 12450.75,

      pendingAmount: 2800,

      nextPayout: null,

      lastPayout: '2026-07-30T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.REJECTED,

      legalName: 'Fatima Noor',

      dateOfBirth: null,

      nationality: null,

      identityDocument: {
        type: 'Passport',

        number: 'P-123456',

        status: DOCUMENT_STATUS.REJECTED,

        uploadedAt: '2026-08-19T08:50:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',

        name: 'property-deed.pdf',

        status: DOCUMENT_STATUS.REJECTED,

        uploadedAt: '2026-08-19T08:55:00.000Z',
      },

      submittedAt: '2026-08-19T09:00:00.000Z',

      reviewedAt: '2026-08-20T11:00:00.000Z',

      reviewedBy: 'Compliance Admin',

      rejectionReason: 'Identity and property ownership documents could not be verified.',
    },

    properties: [
      {
        _id: 'property004',

        title: 'Birmingham Family House',

        category: PROPERTY_CATEGORIES.HOUSE,

        city: 'Birmingham',

        status: PROPERTY_STATUS.UNPUBLISHED,

        featured: false,

        promoted: false,

        pricePerNight: 145,

        bookings: 19,

        earnings: 6850,

        rating: 3.4,

        quality: {
          score: 44,

          level: QUALITY_LEVEL.POOR,

          photoCount: 4,

          descriptionLength: 180,

          responseRate: 54,
        },

        amenities: ['Wi-Fi', 'Kitchen'],

        images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde'],

        approval: {
          submittedAt: '2026-07-20T09:00:00.000Z',

          approvedAt: null,

          approvedBy: null,

          rejectionReason: 'Insufficient property photos and incomplete description.',

          adminNote: 'Please upload more photos and provide complete property information.',
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [
      {
        _id: 'override002',

        propertyId: 'property004',

        type: 'dispute',

        startDate: '2026-09-02',

        endDate: '2026-09-06',

        reason: 'Guest dispute investigation',

        createdBy: 'Admin User',

        createdAt: '2026-08-28T10:00:00.000Z',
      },
    ],

    adminNotes: [
      {
        _id: 'note002',

        text: 'Payout account restricted pending compliance review.',

        createdBy: 'Compliance Admin',

        createdAt: '2026-08-25T10:00:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 4
  // ==================================================================

  {
    _id: 'owner004',

    name: 'Ahmed Khan',

    avatar: 'https://randomuser.me/api/portraits/men/43.jpg',

    email: 'ahmed.khan@example.com',

    phone: '+44 7700 900321',

    status: OWNER_STATUS.BLOCKED,

    city: 'Leeds',

    country: 'United Kingdom',

    joinedAt: '2024-11-01T08:00:00.000Z',

    lastActive: '2026-08-10T10:00:00.000Z',

    performance: {
      averageRating: 2.8,

      responseRate: 42,

      responseTime: '12 hr 15 min',

      bookingAcceptanceRate: 48,

      cancellationRate: 32.4,

      occupancyRate: 21,

      totalBookings: 51,

      completedBookings: 29,
    },

    payout: {
      status: PAYOUT_STATUS.RESTRICTED,

      accountName: 'Ahmed Khan',

      bankName: 'Barclays',

      accountLast4: '3311',

      currency: 'GBP',

      totalEarned: 24680.6,

      pendingAmount: 5680.75,

      nextPayout: null,

      lastPayout: null,
    },

    verification: {
      status: VERIFICATION_STATUS.REJECTED,

      legalName: 'Ahmed Khan',

      dateOfBirth: '1988-09-30',

      nationality: 'British',

      identityDocument: {
        type: 'Passport',

        number: 'P99887766',

        status: DOCUMENT_STATUS.REJECTED,

        uploadedAt: '2026-08-01T12:30:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Ownership Certificate',

        name: 'ownership.pdf',

        status: DOCUMENT_STATUS.REJECTED,

        uploadedAt: '2026-08-01T12:40:00.000Z',
      },

      submittedAt: '2026-08-01T12:30:00.000Z',

      reviewedAt: '2026-08-02T15:00:00.000Z',

      reviewedBy: 'Compliance Admin',

      rejectionReason: 'Identity verification failed.',
    },

    properties: [],

    calendarOverrides: [],

    adminNotes: [
      {
        _id: 'note003',

        text: 'Owner blocked due to repeated compliance violations.',

        createdBy: 'Super Admin',

        createdAt: '2026-08-12T15:00:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 5
  // ==================================================================

  {
    _id: 'owner005',

    name: 'Sophie Williams',

    avatar: 'https://randomuser.me/api/portraits/women/41.jpg',

    email: 'sophie.williams@example.com',

    phone: '+44 7700 900654',

    status: OWNER_STATUS.ACTIVE,

    city: 'Liverpool',

    country: 'United Kingdom',

    joinedAt: '2025-04-14T10:15:00.000Z',

    lastActive: '2026-08-31T12:25:00.000Z',

    performance: {
      averageRating: 4.7,
      responseRate: 94,
      responseTime: '25 min',
      bookingAcceptanceRate: 92,
      cancellationRate: 3.2,
      occupancyRate: 81,
      totalBookings: 96,
      completedBookings: 91,
    },

    payout: {
      status: PAYOUT_STATUS.ACTIVE,
      accountName: 'Sophie Williams',
      bankName: 'Lloyds Bank',
      accountLast4: '7624',
      currency: 'GBP',
      totalEarned: 61280.25,
      pendingAmount: 980.25,
      nextPayout: '2026-09-05T10:00:00.000Z',
      lastPayout: '2026-08-29T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,
      legalName: 'Sophie Anne Williams',
      dateOfBirth: '1990-06-22',
      nationality: 'British',

      identityDocument: {
        type: 'Passport',
        number: 'P44556677',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-04-15T09:20:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',
        name: 'liverpool-property-deed.pdf',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-04-15T09:25:00.000Z',
      },

      submittedAt: '2025-04-15T09:30:00.000Z',
      reviewedAt: '2025-04-15T10:15:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property005',
        title: 'Liverpool Waterfront Apartment',
        category: PROPERTY_CATEGORIES.APARTMENT,
        city: 'Liverpool',
        status: PROPERTY_STATUS.APPROVED,
        featured: true,
        promoted: false,
        pricePerNight: 175,
        bookings: 57,
        earnings: 23140,
        rating: 4.8,

        quality: {
          score: 93,
          level: QUALITY_LEVEL.EXCELLENT,
          photoCount: 21,
          descriptionLength: 1120,
          responseRate: 96,
        },

        amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'TV', 'Balcony', 'Gym'],

        images: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea'],

        approval: {
          submittedAt: '2026-05-10T09:00:00.000Z',
          approvedAt: '2026-05-11T13:30:00.000Z',
          approvedBy: 'Admin User',
          rejectionReason: null,
          adminNote: 'Excellent listing quality and complete documentation.',
        },

        changeHistory: [],
      },

      {
        _id: 'property006',
        title: 'Seaside Liverpool Studio',
        category: PROPERTY_CATEGORIES.STUDIO,
        city: 'Liverpool',
        status: PROPERTY_STATUS.APPROVED,
        featured: false,
        promoted: true,
        pricePerNight: 120,
        bookings: 39,
        earnings: 11280,
        rating: 4.5,

        quality: {
          score: 84,
          level: QUALITY_LEVEL.GOOD,
          photoCount: 16,
          descriptionLength: 820,
          responseRate: 93,
        },

        amenities: ['Wi-Fi', 'Kitchen', 'TV', 'Heating'],

        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'],

        approval: {
          submittedAt: '2026-06-18T09:00:00.000Z',
          approvedAt: '2026-06-19T11:00:00.000Z',
          approvedBy: 'Admin User',
          rejectionReason: null,
          adminNote: null,
        },

        changeHistory: [
          {
            _id: 'change002',
            field: 'pricePerNight',
            oldValue: '135',
            newValue: '120',
            changedBy: 'Admin User',
            changedAt: '2026-08-10T14:00:00.000Z',
          },
        ],
      },
    ],

    calendarOverrides: [
      {
        _id: 'override003',
        propertyId: 'property005',
        type: 'blocked',
        startDate: '2026-09-18',
        endDate: '2026-09-20',
        reason: 'Owner requested private stay',
        createdBy: 'Admin User',
        createdAt: '2026-08-30T10:00:00.000Z',
      },
    ],

    adminNotes: [],
  },

  // ==================================================================
  // OWNER 6
  // ==================================================================

  {
    _id: 'owner006',

    name: 'Daniel Thompson',

    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',

    email: 'daniel.thompson@example.com',

    phone: '+44 7700 900876',

    status: OWNER_STATUS.ACTIVE,

    city: 'Bristol',

    country: 'United Kingdom',

    joinedAt: '2025-05-02T08:40:00.000Z',

    lastActive: '2026-08-31T09:15:00.000Z',

    performance: {
      averageRating: 4.1,
      responseRate: 85,
      responseTime: '1 hr 10 min',
      bookingAcceptanceRate: 87,
      cancellationRate: 6.7,
      occupancyRate: 69,
      totalBookings: 82,
      completedBookings: 76,
    },

    payout: {
      status: PAYOUT_STATUS.UNDER_REVIEW,
      accountName: 'Daniel Thompson',
      bankName: 'NatWest',
      accountLast4: '1189',
      currency: 'GBP',
      totalEarned: 42890.75,
      pendingAmount: 3150,
      nextPayout: null,
      lastPayout: '2026-08-15T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,
      legalName: 'Daniel James Thompson',
      dateOfBirth: '1987-03-14',
      nationality: 'British',

      identityDocument: {
        type: 'Driving Licence',
        number: 'DL-556677',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-05-03T08:30:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Ownership Certificate',
        name: 'bristol-ownership.pdf',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-05-03T08:35:00.000Z',
      },

      submittedAt: '2025-05-03T08:40:00.000Z',
      reviewedAt: '2025-05-03T09:20:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property007',
        title: 'Bristol Harbour Townhouse',
        category: PROPERTY_CATEGORIES.TOWNHOUSE,
        city: 'Bristol',
        status: PROPERTY_STATUS.APPROVED,
        featured: false,
        promoted: true,
        pricePerNight: 205,
        bookings: 48,
        earnings: 19640,
        rating: 4.2,

        quality: {
          score: 78,
          level: QUALITY_LEVEL.GOOD,
          photoCount: 12,
          descriptionLength: 690,
          responseRate: 86,
        },

        amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'Garden', 'Washing Machine'],

        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c'],

        approval: {
          submittedAt: '2026-04-12T09:00:00.000Z',
          approvedAt: '2026-04-14T12:00:00.000Z',
          approvedBy: 'Admin User',
          rejectionReason: null,
          adminNote: 'Approved after minor listing improvements.',
        },

        changeHistory: [],
      },

      {
        _id: 'property008',
        title: 'Bristol Garden Villa',
        category: PROPERTY_CATEGORIES.VILLA,
        city: 'Bristol',
        status: PROPERTY_STATUS.CHANGES_REQUESTED,
        featured: false,
        promoted: false,
        pricePerNight: 310,
        bookings: 0,
        earnings: 0,
        rating: 0,

        quality: {
          score: 61,
          level: QUALITY_LEVEL.AVERAGE,
          photoCount: 8,
          descriptionLength: 510,
          responseRate: 84,
        },

        amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'Garden', 'TV', 'Fireplace'],

        images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde'],

        approval: {
          submittedAt: '2026-08-26T09:00:00.000Z',
          approvedAt: null,
          approvedBy: null,
          rejectionReason: null,
          adminNote: 'Please provide additional bedroom photos and clarify parking arrangements.',
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [],

    adminNotes: [
      {
        _id: 'note004',
        text: 'Payout temporarily under review due to unusual transaction activity.',
        createdBy: 'Finance Admin',
        createdAt: '2026-08-27T11:30:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 7
  // ==================================================================

  {
    _id: 'owner007',

    name: 'Emily Carter',

    avatar: 'https://randomuser.me/api/portraits/women/43.jpg',

    email: 'emily.carter@example.com',

    phone: '+44 7700 900543',

    status: OWNER_STATUS.ACTIVE,

    city: 'Edinburgh',

    country: 'United Kingdom',

    joinedAt: '2025-06-11T12:00:00.000Z',

    lastActive: '2026-08-30T18:42:00.000Z',

    performance: {
      averageRating: 4.9,
      responseRate: 99,
      responseTime: '11 min',
      bookingAcceptanceRate: 97,
      cancellationRate: 1.2,
      occupancyRate: 91,
      totalBookings: 143,
      completedBookings: 140,
    },

    payout: {
      status: PAYOUT_STATUS.ACTIVE,
      accountName: 'Emily Carter',
      bankName: 'Royal Bank of Scotland',
      accountLast4: '4420',
      currency: 'GBP',
      totalEarned: 98420.8,
      pendingAmount: 850.2,
      nextPayout: '2026-09-03T10:00:00.000Z',
      lastPayout: '2026-08-27T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,
      legalName: 'Emily Rose Carter',
      dateOfBirth: '1989-12-08',
      nationality: 'British',

      identityDocument: {
        type: 'Passport',
        number: 'P66778899',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-06-12T09:00:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',
        name: 'edinburgh-property-deed.pdf',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2025-06-12T09:05:00.000Z',
      },

      submittedAt: '2025-06-12T09:10:00.000Z',
      reviewedAt: '2025-06-12T09:45:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property009',
        title: 'Edinburgh Old Town Penthouse',
        category: PROPERTY_CATEGORIES.PENTHOUSE,
        city: 'Edinburgh',
        status: PROPERTY_STATUS.APPROVED,
        featured: true,
        promoted: true,
        pricePerNight: 390,
        bookings: 76,
        earnings: 34890,
        rating: 4.9,

        quality: {
          score: 98,
          level: QUALITY_LEVEL.EXCELLENT,
          photoCount: 31,
          descriptionLength: 1480,
          responseRate: 99,
        },

        amenities: ['Wi-Fi', 'Parking', 'Air Conditioning', 'Kitchen', 'TV', 'Gym', 'Balcony', 'City View'],

        images: ['https://images.unsplash.com/photo-1600607688969-a5bfcd646154', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d'],

        approval: {
          submittedAt: '2026-03-15T09:00:00.000Z',
          approvedAt: '2026-03-16T10:30:00.000Z',
          approvedBy: 'Super Admin',
          rejectionReason: null,
          adminNote: 'Premium listing. Meets all featured-property standards.',
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [
      {
        _id: 'override004',
        propertyId: 'property009',
        type: 'maintenance',
        startDate: '2026-10-05',
        endDate: '2026-10-07',
        reason: 'Heating system maintenance',
        createdBy: 'Admin User',
        createdAt: '2026-08-29T12:00:00.000Z',
      },
    ],

    adminNotes: [
      {
        _id: 'note005',
        text: 'Top-performing owner with consistently excellent guest feedback.',
        createdBy: 'Admin User',
        createdAt: '2026-08-22T09:00:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 8
  // ==================================================================

  {
    _id: 'owner008',

    name: 'Oliver Brown',

    avatar: 'https://randomuser.me/api/portraits/men/46.jpg',

    email: 'oliver.brown@example.com',

    phone: '+44 7700 900765',

    status: OWNER_STATUS.ACTIVE,

    city: 'Glasgow',

    country: 'United Kingdom',

    joinedAt: '2026-01-18T10:30:00.000Z',

    lastActive: '2026-08-31T14:05:00.000Z',

    performance: {
      averageRating: 3.9,
      responseRate: 72,
      responseTime: '3 hr 20 min',
      bookingAcceptanceRate: 76,
      cancellationRate: 10.5,
      occupancyRate: 58,
      totalBookings: 31,
      completedBookings: 27,
    },

    payout: {
      status: PAYOUT_STATUS.NOT_CONFIGURED,
      accountName: 'Oliver Brown',
      bankName: null,
      accountLast4: null,
      currency: 'GBP',
      totalEarned: 9870,
      pendingAmount: 9870,
      nextPayout: null,
      lastPayout: null,
    },

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,
      legalName: 'Oliver James Brown',
      dateOfBirth: '1994-05-19',
      nationality: 'British',

      identityDocument: {
        type: 'Driving Licence',
        number: 'DL-889900',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2026-01-19T08:30:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Ownership Certificate',
        name: 'glasgow-ownership.pdf',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2026-01-19T08:35:00.000Z',
      },

      submittedAt: '2026-01-19T08:40:00.000Z',
      reviewedAt: '2026-01-20T10:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property010',
        title: 'Glasgow Modern Apartment',
        category: PROPERTY_CATEGORIES.APARTMENT,
        city: 'Glasgow',
        status: PROPERTY_STATUS.APPROVED,
        featured: false,
        promoted: false,
        pricePerNight: 135,
        bookings: 31,
        earnings: 9870,
        rating: 3.9,

        quality: {
          score: 73,
          level: QUALITY_LEVEL.GOOD,
          photoCount: 11,
          descriptionLength: 610,
          responseRate: 72,
        },

        amenities: ['Wi-Fi', 'Kitchen', 'TV', 'Heating'],

        images: ['https://images.unsplash.com/photo-1502672023488-70e25813eb80'],

        approval: {
          submittedAt: '2026-02-01T09:00:00.000Z',
          approvedAt: '2026-02-03T11:30:00.000Z',
          approvedBy: 'Admin User',
          rejectionReason: null,
          adminNote: null,
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [],

    adminNotes: [
      {
        _id: 'note006',
        text: 'Owner needs to configure a payout account before next settlement.',
        createdBy: 'Finance Admin',
        createdAt: '2026-08-30T10:00:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 9
  // ==================================================================

  {
    _id: 'owner009',

    name: 'Grace Wilson',

    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',

    email: 'grace.wilson@example.com',

    phone: '+44 7700 900987',

    status: OWNER_STATUS.ACTIVE,

    city: 'Nottingham',

    country: 'United Kingdom',

    joinedAt: '2026-02-08T09:15:00.000Z',

    lastActive: '2026-08-28T16:20:00.000Z',

    performance: {
      averageRating: 4.0,
      responseRate: 88,
      responseTime: '1 hr 45 min',
      bookingAcceptanceRate: 84,
      cancellationRate: 5.8,
      occupancyRate: 62,
      totalBookings: 44,
      completedBookings: 40,
    },

    payout: {
      status: PAYOUT_STATUS.PENDING,
      accountName: 'Grace Wilson',
      bankName: 'Santander',
      accountLast4: '5577',
      currency: 'GBP',
      totalEarned: 17640.5,
      pendingAmount: 17640.5,
      nextPayout: null,
      lastPayout: null,
    },

    verification: {
      status: VERIFICATION_STATUS.CHANGES_REQUESTED,
      legalName: 'Grace Elizabeth Wilson',
      dateOfBirth: '1991-07-27',
      nationality: 'British',

      identityDocument: {
        type: 'Passport',
        number: 'P33445566',
        status: DOCUMENT_STATUS.PENDING,
        uploadedAt: '2026-08-25T09:00:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',
        name: 'nottingham-property-deed.pdf',
        status: DOCUMENT_STATUS.REJECTED,
        uploadedAt: '2026-08-25T09:05:00.000Z',
      },

      submittedAt: '2026-08-25T09:10:00.000Z',
      reviewedAt: '2026-08-26T14:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: 'Property deed does not clearly match the submitted property address.',
    },

    properties: [
      {
        _id: 'property011',
        title: 'Nottingham Family House',
        category: PROPERTY_CATEGORIES.HOUSE,
        city: 'Nottingham',
        status: PROPERTY_STATUS.REJECTED,
        featured: false,
        promoted: false,
        pricePerNight: 155,
        bookings: 0,
        earnings: 0,
        rating: 0,

        quality: {
          score: 57,
          level: QUALITY_LEVEL.AVERAGE,
          photoCount: 8,
          descriptionLength: 390,
          responseRate: 88,
        },

        amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'Garden'],

        images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde'],

        approval: {
          submittedAt: '2026-08-24T09:00:00.000Z',
          approvedAt: null,
          approvedBy: null,
          rejectionReason: 'Ownership documentation could not be matched to the property.',
          adminNote: 'Resubmit valid ownership documentation before requesting approval.',
        },

        changeHistory: [],
      },
    ],

    calendarOverrides: [],

    adminNotes: [
      {
        _id: 'note007',
        text: 'Verification changes requested. Payout remains pending until compliance is completed.',
        createdBy: 'Compliance Admin',
        createdAt: '2026-08-27T10:30:00.000Z',
      },
    ],
  },

  // ==================================================================
  // OWNER 10
  // ==================================================================

  {
    _id: 'owner010',

    name: 'Michael Evans',

    avatar: 'https://randomuser.me/api/portraits/men/48.jpg',

    email: 'michael.evans@example.com',

    phone: '+44 7700 900112',

    status: OWNER_STATUS.SUSPENDED,

    city: 'Sheffield',

    country: 'United Kingdom',

    joinedAt: '2024-12-18T13:45:00.000Z',

    lastActive: '2026-08-21T07:40:00.000Z',

    performance: {
      averageRating: 3.1,
      responseRate: 61,
      responseTime: '5 hr 05 min',
      bookingAcceptanceRate: 67,
      cancellationRate: 21.3,
      occupancyRate: 37,
      totalBookings: 63,
      completedBookings: 48,
    },

    payout: {
      status: PAYOUT_STATUS.RESTRICTED,
      accountName: 'Michael Evans',
      bankName: 'HSBC',
      accountLast4: '2244',
      currency: 'GBP',
      totalEarned: 28750.3,
      pendingAmount: 7420.3,
      nextPayout: null,
      lastPayout: '2026-07-18T10:00:00.000Z',
    },

    verification: {
      status: VERIFICATION_STATUS.VERIFIED,
      legalName: 'Michael John Evans',
      dateOfBirth: '1985-02-11',
      nationality: 'British',

      identityDocument: {
        type: 'Passport',
        number: 'P11223344',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2024-12-19T09:00:00.000Z',
      },

      ownershipDocument: {
        type: 'Property Deed',
        name: 'sheffield-deed.pdf',
        status: DOCUMENT_STATUS.VERIFIED,
        uploadedAt: '2024-12-19T09:05:00.000Z',
      },

      submittedAt: '2024-12-19T09:10:00.000Z',
      reviewedAt: '2024-12-19T10:00:00.000Z',
      reviewedBy: 'Compliance Admin',
      rejectionReason: null,
    },

    properties: [
      {
        _id: 'property012',
        title: 'Sheffield City House',
        category: PROPERTY_CATEGORIES.HOUSE,
        city: 'Sheffield',
        status: PROPERTY_STATUS.UNPUBLISHED,
        featured: false,
        promoted: false,
        pricePerNight: 130,
        bookings: 28,
        earnings: 9340,
        rating: 3.1,

        quality: {
          score: 39,
          level: QUALITY_LEVEL.POOR,
          photoCount: 3,
          descriptionLength: 160,
          responseRate: 61,
        },

        amenities: ['Wi-Fi', 'Kitchen'],

        images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6'],

        approval: {
          submittedAt: '2026-07-05T09:00:00.000Z',
          approvedAt: null,
          approvedBy: null,
          rejectionReason: 'Listing does not meet minimum quality requirements.',
          adminNote: 'Improve listing photos, description, and guest communication metrics.',
        },

        changeHistory: [
          {
            _id: 'change003',
            field: 'status',
            oldValue: 'approved',
            newValue: 'unpublished',
            changedBy: 'Super Admin',
            changedAt: '2026-08-11T15:00:00.000Z',
          },
        ],
      },
    ],

    calendarOverrides: [
      {
        _id: 'override005',
        propertyId: 'property012',
        type: 'dispute',
        startDate: '2026-09-14',
        endDate: '2026-09-18',
        reason: 'Active guest complaint investigation',
        createdBy: 'Support Admin',
        createdAt: '2026-08-26T13:00:00.000Z',
      },
    ],

    adminNotes: [
      {
        _id: 'note008',
        text: 'Owner suspended following repeated guest complaints and high cancellation rate.',
        createdBy: 'Super Admin',
        createdAt: '2026-08-22T15:00:00.000Z',
      },
      {
        _id: 'note009',
        text: 'Payout restricted while account is under administrative review.',
        createdBy: 'Finance Admin',
        createdAt: '2026-08-23T11:00:00.000Z',
      },
    ],
  },
];

// ----------------------------------------------------------------------
// HELPERS
// ----------------------------------------------------------------------

export function getPropertyOwnerById(id) {
  return PROPERTY_OWNERS_DUMMY_DATA.find((owner) => owner._id === id);
}
