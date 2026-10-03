// ----------------------------------------------------------------------
// CAR OWNER STATUS
// ----------------------------------------------------------------------

export const CAR_OWNER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  BLOCKED: 'blocked',
};

// ----------------------------------------------------------------------
// OWNER TYPE
// ----------------------------------------------------------------------

export const OWNER_TYPE = {
  FLEET: 'fleet',
  INDIVIDUAL: 'individual',
};

// ----------------------------------------------------------------------
// VEHICLE STATUS
// ----------------------------------------------------------------------

export const VEHICLE_STATUS = {
  ACTIVE: 'active',
  PENDING: 'pending',
  REJECTED: 'rejected',
  CHANGES_REQUESTED: 'changes_requested',
  SUSPENDED: 'suspended',
  OFF_MARKET: 'off_market',
};

// ----------------------------------------------------------------------
// VEHICLE CATEGORY
// ----------------------------------------------------------------------

export const VEHICLE_CATEGORY = {
  ECONOMY: 'economy',
  COMFORT: 'comfort',
  XL: 'xl',
  LUXURY: 'luxury',
  VAN: 'van',
};

// ----------------------------------------------------------------------
// DOCUMENT STATUS
// ----------------------------------------------------------------------

export const DOCUMENT_STATUS = {
  VERIFIED: 'verified',
  PENDING: 'pending',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
};

// ----------------------------------------------------------------------
// COMPLIANCE STATUS
// ----------------------------------------------------------------------

export const COMPLIANCE_STATUS = {
  VALID: 'valid',
  EXPIRING_SOON: 'expiring_soon',
  EXPIRED: 'expired',
  MISSING: 'missing',
};

// ----------------------------------------------------------------------
// MAINTENANCE STATUS
// ----------------------------------------------------------------------

export const MAINTENANCE_STATUS = {
  OPERATIONAL: 'operational',
  SERVICE_DUE: 'service_due',
  IN_SERVICE: 'in_service',
  GROUNDED: 'grounded',
};

// ----------------------------------------------------------------------
// PRICING REVIEW STATUS
// ----------------------------------------------------------------------

export const PRICING_REVIEW_STATUS = {
  APPROVED: 'approved',
  PENDING: 'pending',
  FLAGGED: 'flagged',
};

// ----------------------------------------------------------------------
// DRIVER STATUS
// ----------------------------------------------------------------------

export const DRIVER_STATUS = {
  ACTIVE: 'active',
  PENDING: 'pending',
  SUSPENDED: 'suspended',
  REJECTED: 'rejected',
};

// ----------------------------------------------------------------------
// DRIVER ONLINE STATUS
// ----------------------------------------------------------------------

export const DRIVER_ONLINE_STATUS = {
  ONLINE: 'online',
  ON_TRIP: 'on_trip',
  OFFLINE: 'offline',
};

// ----------------------------------------------------------------------
// ASSIGNMENT RULE
// ----------------------------------------------------------------------

export const ASSIGNMENT_RULE = {
  MANUAL: 'manual',
  NEAREST: 'nearest',
  ROUND_ROBIN: 'round_robin',
};

// ----------------------------------------------------------------------
// TRIP STATUS
// ----------------------------------------------------------------------

export const TRIP_STATUS = {
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  DISPUTED: 'disputed',
  ONGOING: 'ongoing',
};

// ----------------------------------------------------------------------
// OTP EVENT TYPE
// ----------------------------------------------------------------------

export const OTP_EVENT_TYPE = {
  GENERATED: 'generated',
  DELIVERED: 'delivered',
  VERIFIED: 'verified',
  FAILED: 'failed',
  RESENT: 'resent',
};

// ----------------------------------------------------------------------
// INCIDENT TYPE
// ----------------------------------------------------------------------

export const INCIDENT_TYPE = {
  ACCIDENT: 'accident',
  DAMAGE: 'damage',
  SOS: 'sos',
  BREAKDOWN: 'breakdown',
};

// ----------------------------------------------------------------------
// INCIDENT SEVERITY
// ----------------------------------------------------------------------

export const INCIDENT_SEVERITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
};

// ----------------------------------------------------------------------
// INCIDENT STATUS
// ----------------------------------------------------------------------

export const INCIDENT_STATUS = {
  OPEN: 'open',
  INVESTIGATING: 'investigating',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
};

// ----------------------------------------------------------------------
// CATEGORY PRICING RULES
//
// Platform level rules each vehicle category must respect.
// Vehicle pricing outside these bands is flagged for review.
// ----------------------------------------------------------------------

export const CATEGORY_PRICING_RULES = [
  {
    _id: 'rule-economy',
    category: VEHICLE_CATEGORY.ECONOMY,
    label: 'Economy',
    seats: 4,
    baseFare: { min: 2.0, max: 3.5 },
    perKm: { min: 0.9, max: 1.4 },
    perMinute: { min: 0.12, max: 0.22 },
    minimumFare: { min: 4.0, max: 6.5 },
    maxSurge: 1.8,
    commissionRate: 18,
    maxVehicleAge: 10,
  },
  {
    _id: 'rule-comfort',
    category: VEHICLE_CATEGORY.COMFORT,
    label: 'Comfort',
    seats: 4,
    baseFare: { min: 3.0, max: 4.75 },
    perKm: { min: 1.2, max: 1.85 },
    perMinute: { min: 0.18, max: 0.3 },
    minimumFare: { min: 6.0, max: 9.0 },
    maxSurge: 2.0,
    commissionRate: 20,
    maxVehicleAge: 8,
  },
  {
    _id: 'rule-xl',
    category: VEHICLE_CATEGORY.XL,
    label: 'XL (6 seats)',
    seats: 6,
    baseFare: { min: 4.0, max: 6.0 },
    perKm: { min: 1.6, max: 2.4 },
    perMinute: { min: 0.22, max: 0.38 },
    minimumFare: { min: 8.0, max: 12.0 },
    maxSurge: 2.0,
    commissionRate: 20,
    maxVehicleAge: 8,
  },
  {
    _id: 'rule-luxury',
    category: VEHICLE_CATEGORY.LUXURY,
    label: 'Luxury',
    seats: 4,
    baseFare: { min: 7.0, max: 12.0 },
    perKm: { min: 2.5, max: 4.0 },
    perMinute: { min: 0.4, max: 0.7 },
    minimumFare: { min: 15.0, max: 25.0 },
    maxSurge: 1.6,
    commissionRate: 25,
    maxVehicleAge: 5,
  },
  {
    _id: 'rule-van',
    category: VEHICLE_CATEGORY.VAN,
    label: 'Van (8 seats)',
    seats: 8,
    baseFare: { min: 5.0, max: 8.0 },
    perKm: { min: 1.9, max: 2.9 },
    perMinute: { min: 0.25, max: 0.45 },
    minimumFare: { min: 10.0, max: 16.0 },
    maxSurge: 1.8,
    commissionRate: 22,
    maxVehicleAge: 9,
  },
];

// ----------------------------------------------------------------------
// CAR OWNER MOCK DATA
// ----------------------------------------------------------------------

export const DRIVER_KPIS = [
  {
    title: 'Owners & Drivers',
    total: 4,
    percent: 7.5,
    icon: 'solar:users-group-rounded-bold',
    color: 'primary',
    format: 'number',
  },
  {
    title: 'Fleet Size',
    total: 11,
    percent: 10.0,
    icon: 'solar:garage-bold',
    color: 'info',
    format: 'number',
  },
  {
    title: 'Driver Network',
    total: 11,
    percent: 8.8,
    icon: 'solar:users-group-two-rounded-bold',
    color: 'success',
    format: 'number',
  },
  {
    title: 'Total Earnings',
    total: 290462.65,
    percent: 14.2,
    icon: 'solar:wallet-money-bold',
    color: 'success',
    format: 'currency',
  },
  {
    title: 'Vehicle Approvals',
    total: 3,
    percent: -16.7,
    icon: 'solar:car-bold',
    color: 'warning',
    format: 'number',
  },
  {
    title: 'Driver Approvals',
    total: 2,
    percent: -20.0,
    icon: 'solar:document-add-bold',
    color: 'warning',
    format: 'number',
  },
  {
    title: 'Document Expiry',
    total: 7,
    percent: 12.5,
    icon: 'solar:shield-warning-bold',
    color: 'error',
    format: 'number',
  },
  {
    title: 'Open Incidents',
    total: 2,
    percent: -25.0,
    icon: 'solar:danger-triangle-bold',
    color: 'error',
    format: 'number',
  },
];

export const CAR_OWNERS_DUMMY_DATA = [
  {
    _id: 'carowner001',

    name: 'Imran Chaudhry',

    companyName: 'Chaudhry Fleet Services Ltd',

    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',

    email: 'imran.chaudhry@example.com',

    phone: '+44 7700 900411',

    status: CAR_OWNER_STATUS.ACTIVE,

    ownerType: OWNER_TYPE.FLEET,

    city: 'Manchester',

    country: 'United Kingdom',

    joinedAt: '2024-11-04T09:15:00.000Z',

    lastActive: '2026-08-31T18:20:00.000Z',

    // --------------------------------------------------------------
    // FLEET PERFORMANCE
    // --------------------------------------------------------------

    performance: {
      averageRating: 4.8,

      acceptanceRate: 93,

      completionRate: 97,

      cancellationRate: 3.1,

      onTimeRate: 91,

      totalTrips: 4218,

      completedTrips: 4092,

      last30DaysTrips: 388,
    },

    // --------------------------------------------------------------
    // EARNINGS
    // --------------------------------------------------------------

    earnings: {
      currency: 'GBP',

      totalEarned: 128450.75,

      pendingAmount: 3120.4,

      last30Days: 11840.25,

      commissionRate: 20,
    },

    // --------------------------------------------------------------
    // DRIVER ASSIGNMENT RULES
    // --------------------------------------------------------------

    assignment: {
      mode: ASSIGNMENT_RULE.NEAREST,

      searchRadiusKm: 6,

      maxAssignmentAttempts: 3,

      reassignAfterSeconds: 20,

      allowDriverChoice: true,

      prioritiseHighRating: true,

      minimumDriverRating: 4.2,

      roundRobinResetHours: 24,

      lastUpdatedAt: '2026-08-12T11:05:00.000Z',

      lastUpdatedBy: 'Operations Admin',
    },

    // --------------------------------------------------------------
    // VEHICLES
    // --------------------------------------------------------------

    vehicles: [
      {
        _id: 'vehicle001',

        make: 'Toyota',

        model: 'Prius',

        year: 2022,

        plate: 'MA22 KLD',

        vin: 'JTDKB20U793521884',

        colour: 'Silver',

        seats: 4,

        category: VEHICLE_CATEGORY.COMFORT,

        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=640&q=80',

        status: VEHICLE_STATUS.ACTIVE,

        assignedDriverId: 'driver001',

        totalTrips: 1420,

        rating: 4.9,

        earnings: 42180.5,

        approval: {
          status: 'approved',
          submittedAt: '2024-11-06T10:00:00.000Z',
          reviewedAt: '2024-11-07T09:20:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc001', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2024-11-06T10:02:00.000Z', expiresAt: null },
            {
              _id: 'doc002',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-02-14T08:30:00.000Z',
              expiresAt: '2027-02-14T00:00:00.000Z',
            },
            {
              _id: 'doc003',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-03-02T14:10:00.000Z',
              expiresAt: '2027-03-02T00:00:00.000Z',
            },
            {
              _id: 'doc004',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-01-20T09:00:00.000Z',
              expiresAt: '2027-01-20T00:00:00.000Z',
            },
          ],
        },

        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'MA22 KLD', authority: 'DVLA', expiresAt: '2027-04-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Aviva', policyNumber: 'AV-88213445', expiresAt: '2027-02-14T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-5521-8890', expiresAt: '2027-03-02T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-MCR-40218', expiresAt: '2027-01-20T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },

        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 118400,
          lastServiceAt: '2026-06-18T09:00:00.000Z',
          nextServiceDue: '2026-12-18T09:00:00.000Z',
          notes: 'Routine 6-month service completed. No advisories.',
        },

        pricing: {
          baseFare: 3.5,
          perKm: 1.45,
          perMinute: 0.22,
          minimumFare: 7.0,
          surgeMultiplier: 1.4,
          cancellationFee: 4.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-07-01T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle002',

        make: 'Mercedes-Benz',

        model: 'E-Class',

        year: 2023,

        plate: 'MA23 XRT',

        vin: 'WDD2130421A889210',

        colour: 'Obsidian Black',

        seats: 4,

        category: VEHICLE_CATEGORY.LUXURY,

        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=640&q=80',

        status: VEHICLE_STATUS.ACTIVE,

        assignedDriverId: 'driver002',

        totalTrips: 862,

        rating: 4.9,

        earnings: 51240.25,

        approval: {
          status: 'approved',
          submittedAt: '2025-03-10T10:00:00.000Z',
          reviewedAt: '2025-03-11T11:30:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc005', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2025-03-10T10:04:00.000Z', expiresAt: null },
            {
              _id: 'doc006',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-09-22T08:00:00.000Z',
              expiresAt: '2026-09-22T00:00:00.000Z',
            },
            {
              _id: 'doc007',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-04-11T13:00:00.000Z',
              expiresAt: '2027-04-11T00:00:00.000Z',
            },
            {
              _id: 'doc008',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-12-05T09:00:00.000Z',
              expiresAt: '2026-12-05T00:00:00.000Z',
            },
          ],
        },

        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'MA23 XRT', authority: 'DVLA', expiresAt: '2027-05-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'AXA', policyNumber: 'AX-77120934', expiresAt: '2026-09-22T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRING_SOON },
          mot: { certificateNumber: 'MOT-9014-2231', expiresAt: '2027-04-11T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-MCR-40877', expiresAt: '2026-12-05T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },

        maintenance: {
          status: MAINTENANCE_STATUS.SERVICE_DUE,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 64210,
          lastServiceAt: '2026-02-28T09:00:00.000Z',
          nextServiceDue: '2026-09-10T09:00:00.000Z',
          notes: 'Service due within 10 days. Front brake pads flagged as advisory.',
        },

        pricing: {
          baseFare: 9.5,
          perKm: 3.2,
          perMinute: 0.55,
          minimumFare: 18.0,
          surgeMultiplier: 1.5,
          cancellationFee: 9.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-07-01T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle003',

        make: 'Ford',

        model: 'Galaxy',

        year: 2021,

        plate: 'MA21 PWQ',

        vin: 'WF0SXXGBWSMB19042',

        colour: 'Magnetic Grey',

        seats: 6,

        category: VEHICLE_CATEGORY.XL,

        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=640&q=80',

        status: VEHICLE_STATUS.OFF_MARKET,

        assignedDriverId: 'driver003',

        totalTrips: 1104,

        rating: 4.6,

        earnings: 28940.0,

        approval: {
          status: 'approved',
          submittedAt: '2024-11-06T10:10:00.000Z',
          reviewedAt: '2024-11-07T09:40:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc009', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2024-11-06T10:12:00.000Z', expiresAt: null },
            {
              _id: 'doc010',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-05-30T08:00:00.000Z',
              expiresAt: '2027-05-30T00:00:00.000Z',
            },
            {
              _id: 'doc011',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-01-15T13:00:00.000Z',
              expiresAt: '2027-01-15T00:00:00.000Z',
            },
          ],
        },

        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'MA21 PWQ', authority: 'DVLA', expiresAt: '2027-02-28T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Direct Line', policyNumber: 'DL-31009822', expiresAt: '2027-05-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-4410-7761', expiresAt: '2027-01-15T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-MCR-39218', expiresAt: '2026-11-01T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },

        maintenance: {
          status: MAINTENANCE_STATUS.IN_SERVICE,
          offMarket: true,
          offMarketReason: 'Gearbox repair at authorised garage',
          offMarketSince: '2026-08-24T08:00:00.000Z',
          odometerKm: 192880,
          lastServiceAt: '2026-08-24T08:00:00.000Z',
          nextServiceDue: '2026-09-08T08:00:00.000Z',
          notes: 'Removed from market by admin while the gearbox is replaced. Expected back 08 Sep.',
        },

        pricing: {
          baseFare: 5.0,
          perKm: 1.95,
          perMinute: 0.3,
          minimumFare: 9.5,
          surgeMultiplier: 1.6,
          cancellationFee: 6.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-06-14T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle004',

        make: 'Kia',

        model: 'Niro EV',

        year: 2024,

        plate: 'MA24 ZBN',

        vin: 'KNACC81CFP5220981',

        colour: 'Snow White Pearl',

        seats: 4,

        category: VEHICLE_CATEGORY.ECONOMY,

        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=640&q=80',

        status: VEHICLE_STATUS.PENDING,

        assignedDriverId: null,

        totalTrips: 0,

        rating: 0,

        earnings: 0,

        approval: {
          status: 'pending',
          submittedAt: '2026-08-27T15:40:00.000Z',
          reviewedAt: null,
          reviewedBy: null,
          rejectionReason: null,
          documents: [
            { _id: 'doc012', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2026-08-27T15:41:00.000Z', expiresAt: null },
            {
              _id: 'doc013',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-27T15:44:00.000Z',
              expiresAt: '2027-08-20T00:00:00.000Z',
            },
            { _id: 'doc014', name: 'MOT Certificate', type: 'MOT', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-27T15:46:00.000Z', expiresAt: '2027-08-01T00:00:00.000Z' },
            {
              _id: 'doc015',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-27T15:48:00.000Z',
              expiresAt: '2027-08-27T00:00:00.000Z',
            },
          ],
        },

        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'MA24 ZBN', authority: 'DVLA', expiresAt: '2027-08-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Admiral', policyNumber: 'AD-55210984', expiresAt: '2027-08-20T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-1120-4432', expiresAt: '2027-08-01T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-MCR-41902', expiresAt: '2027-08-27T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },

        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 1840,
          lastServiceAt: null,
          nextServiceDue: '2027-02-27T09:00:00.000Z',
          notes: 'New vehicle awaiting onboarding approval.',
        },

        pricing: {
          baseFare: 3.9,
          perKm: 1.55,
          perMinute: 0.24,
          minimumFare: 7.5,
          surgeMultiplier: 1.9,
          cancellationFee: 4.0,
          reviewStatus: PRICING_REVIEW_STATUS.FLAGGED,
          lastReviewedAt: null,
          reviewedBy: null,
        },
      },
    ],

    // --------------------------------------------------------------
    // DRIVERS
    // --------------------------------------------------------------

    drivers: [
      {
        _id: 'driver001',

        name: 'Ahsan Iqbal',

        avatar: 'https://randomuser.me/api/portraits/men/12.jpg',

        email: 'ahsan.iqbal@example.com',

        phone: '+44 7700 900512',

        status: DRIVER_STATUS.ACTIVE,

        onlineStatus: DRIVER_ONLINE_STATUS.ON_TRIP,

        assignedVehicleId: 'vehicle001',

        joinedAt: '2024-11-10T09:00:00.000Z',

        lastActive: '2026-09-01T08:45:00.000Z',

        location: { lat: 53.4808, lng: -2.2426, area: 'Manchester City Centre', updatedAt: '2026-09-01T08:45:00.000Z' },

        approval: {
          status: 'approved',
          submittedAt: '2024-11-08T10:00:00.000Z',
          reviewedAt: '2024-11-09T14:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'IQBAL901124AH9AB',
            class: 'Full UK – Category B',
            issuedAt: '2019-11-24T00:00:00.000Z',
            expiresAt: '2029-11-24T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2024-448211',
            checkedAt: '2024-11-09T11:20:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/12.jpg',
            uploadedAt: '2024-11-08T10:05:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc001',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2024-11-08T10:02:00.000Z',
              expiresAt: '2029-11-24T00:00:00.000Z',
            },
            {
              _id: 'ddoc002',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2024-11-08T10:06:00.000Z',
              expiresAt: '2027-11-09T00:00:00.000Z',
            },
            {
              _id: 'ddoc003',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2024-11-08T10:08:00.000Z',
              expiresAt: '2027-06-30T00:00:00.000Z',
            },
            { _id: 'ddoc004', name: 'Proof of Right to Work', type: 'Identity', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2024-11-08T10:10:00.000Z', expiresAt: null },
          ],
        },

        performance: {
          rating: 4.9,
          totalRatings: 1284,
          totalTrips: 1420,
          completedTrips: 1391,
          cancelledTrips: 29,
          acceptanceRate: 96,
          completionRate: 98,
          onTimeRate: 94,
          last30DaysTrips: 142,
          complaints: 2,
        },
      },

      {
        _id: 'driver002',

        name: 'Marcus Bennett',

        avatar: 'https://randomuser.me/api/portraits/men/55.jpg',

        email: 'marcus.bennett@example.com',

        phone: '+44 7700 900518',

        status: DRIVER_STATUS.ACTIVE,

        onlineStatus: DRIVER_ONLINE_STATUS.ONLINE,

        assignedVehicleId: 'vehicle002',

        joinedAt: '2025-03-14T09:00:00.000Z',

        lastActive: '2026-09-01T08:52:00.000Z',

        location: { lat: 53.4668, lng: -2.2339, area: 'Deansgate', updatedAt: '2026-09-01T08:52:00.000Z' },

        approval: {
          status: 'approved',
          submittedAt: '2025-03-11T09:00:00.000Z',
          reviewedAt: '2025-03-13T15:30:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'BENNE802145MB9CD',
            class: 'Full UK – Category B',
            issuedAt: '2016-02-14T00:00:00.000Z',
            expiresAt: '2026-09-20T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-119043',
            checkedAt: '2025-03-13T10:00:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/55.jpg',
            uploadedAt: '2025-03-11T09:04:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc005',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-03-11T09:02:00.000Z',
              expiresAt: '2026-09-20T00:00:00.000Z',
            },
            {
              _id: 'ddoc006',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-03-11T09:05:00.000Z',
              expiresAt: '2028-03-13T00:00:00.000Z',
            },
            {
              _id: 'ddoc007',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-03-11T09:07:00.000Z',
              expiresAt: '2028-03-01T00:00:00.000Z',
            },
          ],
        },

        performance: {
          rating: 4.9,
          totalRatings: 802,
          totalTrips: 862,
          completedTrips: 845,
          cancelledTrips: 17,
          acceptanceRate: 91,
          completionRate: 98,
          onTimeRate: 93,
          last30DaysTrips: 96,
          complaints: 1,
        },
      },

      {
        _id: 'driver003',

        name: 'Ravi Sharma',

        avatar: 'https://randomuser.me/api/portraits/men/71.jpg',

        email: 'ravi.sharma@example.com',

        phone: '+44 7700 900524',

        status: DRIVER_STATUS.SUSPENDED,

        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,

        assignedVehicleId: 'vehicle003',

        joinedAt: '2025-01-22T09:00:00.000Z',

        lastActive: '2026-08-24T19:10:00.000Z',

        location: { lat: 53.4531, lng: -2.2726, area: 'Old Trafford', updatedAt: '2026-08-24T19:10:00.000Z' },

        suspension: {
          reason: 'Repeated late arrivals and an open damage incident under investigation.',
          suspendedAt: '2026-08-25T09:00:00.000Z',
          suspendedBy: 'Operations Admin',
          reviewAt: '2026-09-10T09:00:00.000Z',
        },

        approval: {
          status: 'approved',
          submittedAt: '2025-01-19T09:00:00.000Z',
          reviewedAt: '2025-01-21T12:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'SHARM750318RS7EF',
            class: 'Full UK – Category B',
            issuedAt: '2018-03-18T00:00:00.000Z',
            expiresAt: '2028-03-18T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-002177',
            checkedAt: '2025-01-21T10:00:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/71.jpg',
            uploadedAt: '2025-01-19T09:03:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc008',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-01-19T09:01:00.000Z',
              expiresAt: '2028-03-18T00:00:00.000Z',
            },
            {
              _id: 'ddoc009',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-01-19T09:04:00.000Z',
              expiresAt: '2028-01-21T00:00:00.000Z',
            },
            {
              _id: 'ddoc010',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.EXPIRED,
              uploadedAt: '2025-01-19T09:06:00.000Z',
              expiresAt: '2026-08-15T00:00:00.000Z',
            },
          ],
        },

        performance: {
          rating: 4.3,
          totalRatings: 1042,
          totalTrips: 1104,
          completedTrips: 1038,
          cancelledTrips: 66,
          acceptanceRate: 78,
          completionRate: 94,
          onTimeRate: 81,
          last30DaysTrips: 58,
          complaints: 9,
        },
      },

      {
        _id: 'driver004',

        name: 'Leah Turner',

        avatar: 'https://randomuser.me/api/portraits/women/24.jpg',

        email: 'leah.turner@example.com',

        phone: '+44 7700 900530',

        status: DRIVER_STATUS.PENDING,

        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,

        assignedVehicleId: null,

        joinedAt: '2026-08-26T11:00:00.000Z',

        lastActive: '2026-08-30T17:00:00.000Z',

        location: { lat: 53.4894, lng: -2.2201, area: 'Ancoats', updatedAt: '2026-08-30T17:00:00.000Z' },

        approval: {
          status: 'pending',
          submittedAt: '2026-08-26T11:20:00.000Z',
          reviewedAt: null,
          reviewedBy: null,
          rejectionReason: null,
          licence: {
            number: 'TURNE930807LT2GH',
            class: 'Full UK – Category B',
            issuedAt: '2021-08-07T00:00:00.000Z',
            expiresAt: '2031-08-07T00:00:00.000Z',
            status: DOCUMENT_STATUS.PENDING,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.PENDING,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2026-771204',
            checkedAt: null,
            result: 'Awaiting provider response',
          },
          photo: {
            status: DOCUMENT_STATUS.PENDING,
            url: 'https://randomuser.me/api/portraits/women/24.jpg',
            uploadedAt: '2026-08-26T11:24:00.000Z',
            note: 'Awaiting manual photo/licence match.',
          },
          documents: [
            {
              _id: 'ddoc011',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-26T11:21:00.000Z',
              expiresAt: '2031-08-07T00:00:00.000Z',
            },
            { _id: 'ddoc012', name: 'DBS Enhanced Certificate', type: 'Background', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-26T11:25:00.000Z', expiresAt: null },
            { _id: 'ddoc013', name: 'Profile Photograph', type: 'Photo', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-26T11:24:00.000Z', expiresAt: null },
          ],
        },

        performance: {
          rating: 0,
          totalRatings: 0,
          totalTrips: 0,
          completedTrips: 0,
          cancelledTrips: 0,
          acceptanceRate: 0,
          completionRate: 0,
          onTimeRate: 0,
          last30DaysTrips: 0,
          complaints: 0,
        },
      },
    ],

    // --------------------------------------------------------------
    // TRIPS (AUDIT)
    // --------------------------------------------------------------

    trips: [
      {
        _id: 'trip001',
        reference: 'TRP-2026-448210',
        status: TRIP_STATUS.COMPLETED,
        driverId: 'driver001',
        driverName: 'Ahsan Iqbal',
        vehicleId: 'vehicle001',
        vehiclePlate: 'MA22 KLD',
        riderName: 'Hannah Wills',
        assignmentMode: ASSIGNMENT_RULE.NEAREST,
        requestedAt: '2026-08-31T17:02:00.000Z',
        acceptedAt: '2026-08-31T17:02:14.000Z',
        startedAt: '2026-08-31T17:08:40.000Z',
        completedAt: '2026-08-31T17:31:12.000Z',
        pickup: { address: 'Manchester Piccadilly Station', lat: 53.4774, lng: -2.2309 },
        dropoff: { address: 'Salford Quays, MediaCityUK', lat: 53.4723, lng: -2.2971 },
        distanceKm: 7.4,
        durationMin: 22.5,
        waitingMin: 2.1,
        fare: 18.4,
        surgeApplied: 1.0,
        paymentMethod: 'Card',
        rating: 5,
        route: [
          { lat: 53.4774, lng: -2.2309, at: '2026-08-31T17:08:40.000Z', speedKph: 0 },
          { lat: 53.4761, lng: -2.2418, at: '2026-08-31T17:12:05.000Z', speedKph: 32 },
          { lat: 53.4744, lng: -2.2586, at: '2026-08-31T17:17:30.000Z', speedKph: 41 },
          { lat: 53.4738, lng: -2.2782, at: '2026-08-31T17:23:55.000Z', speedKph: 38 },
          { lat: 53.4723, lng: -2.2971, at: '2026-08-31T17:31:12.000Z', speedKph: 0 },
        ],
        otpEvents: [
          { _id: 'otp001', type: OTP_EVENT_TYPE.GENERATED, code: '4821', at: '2026-08-31T17:02:16.000Z', actor: 'System' },
          { _id: 'otp002', type: OTP_EVENT_TYPE.DELIVERED, code: '4821', at: '2026-08-31T17:02:19.000Z', actor: 'SMS Gateway' },
          { _id: 'otp003', type: OTP_EVENT_TYPE.VERIFIED, code: '4821', at: '2026-08-31T17:08:38.000Z', actor: 'Ahsan Iqbal' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-08-31T17:02:00.000Z', actor: 'Hannah Wills' },
          { action: 'Driver assigned via nearest rule', timestamp: '2026-08-31T17:02:12.000Z', actor: 'System' },
          { action: 'Trip accepted by driver', timestamp: '2026-08-31T17:02:14.000Z', actor: 'Ahsan Iqbal' },
          { action: 'Driver arrived at pickup', timestamp: '2026-08-31T17:06:30.000Z', actor: 'Ahsan Iqbal' },
          { action: 'Start OTP verified', timestamp: '2026-08-31T17:08:38.000Z', actor: 'Ahsan Iqbal' },
          { action: 'Trip completed and fare paid', timestamp: '2026-08-31T17:31:12.000Z', actor: 'System' },
        ],
      },

      {
        _id: 'trip002',
        reference: 'TRP-2026-448022',
        status: TRIP_STATUS.DISPUTED,
        driverId: 'driver003',
        driverName: 'Ravi Sharma',
        vehicleId: 'vehicle003',
        vehiclePlate: 'MA21 PWQ',
        riderName: 'Oliver Grant',
        assignmentMode: ASSIGNMENT_RULE.ROUND_ROBIN,
        requestedAt: '2026-08-24T18:12:00.000Z',
        acceptedAt: '2026-08-24T18:13:40.000Z',
        startedAt: '2026-08-24T18:26:10.000Z',
        completedAt: '2026-08-24T19:04:48.000Z',
        pickup: { address: 'Trafford Centre, Main Entrance', lat: 53.4658, lng: -2.3486 },
        dropoff: { address: 'Chorlton, Barlow Moor Road', lat: 53.4372, lng: -2.2761 },
        distanceKm: 9.8,
        durationMin: 38.6,
        waitingMin: 12.5,
        fare: 27.6,
        surgeApplied: 1.6,
        paymentMethod: 'Wallet',
        rating: 2,
        route: [
          { lat: 53.4658, lng: -2.3486, at: '2026-08-24T18:26:10.000Z', speedKph: 0 },
          { lat: 53.4601, lng: -2.3288, at: '2026-08-24T18:34:22.000Z', speedKph: 28 },
          { lat: 53.4489, lng: -2.3042, at: '2026-08-24T18:47:05.000Z', speedKph: 19 },
          { lat: 53.4418, lng: -2.2874, at: '2026-08-24T18:56:41.000Z', speedKph: 24 },
          { lat: 53.4372, lng: -2.2761, at: '2026-08-24T19:04:48.000Z', speedKph: 0 },
        ],
        otpEvents: [
          { _id: 'otp004', type: OTP_EVENT_TYPE.GENERATED, code: '7710', at: '2026-08-24T18:13:42.000Z', actor: 'System' },
          { _id: 'otp005', type: OTP_EVENT_TYPE.DELIVERED, code: '7710', at: '2026-08-24T18:13:47.000Z', actor: 'SMS Gateway' },
          { _id: 'otp006', type: OTP_EVENT_TYPE.FAILED, code: '7100', at: '2026-08-24T18:22:03.000Z', actor: 'Ravi Sharma' },
          { _id: 'otp007', type: OTP_EVENT_TYPE.RESENT, code: '7710', at: '2026-08-24T18:23:30.000Z', actor: 'System' },
          { _id: 'otp008', type: OTP_EVENT_TYPE.VERIFIED, code: '7710', at: '2026-08-24T18:26:08.000Z', actor: 'Ravi Sharma' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-08-24T18:12:00.000Z', actor: 'Oliver Grant' },
          { action: 'Driver assigned via round-robin rule', timestamp: '2026-08-24T18:13:35.000Z', actor: 'System' },
          { action: 'Trip accepted by driver', timestamp: '2026-08-24T18:13:40.000Z', actor: 'Ravi Sharma' },
          { action: 'Driver arrived 11 minutes late', timestamp: '2026-08-24T18:21:00.000Z', actor: 'System' },
          { action: 'Start OTP failed – incorrect code', timestamp: '2026-08-24T18:22:03.000Z', actor: 'Ravi Sharma' },
          { action: 'Start OTP verified after resend', timestamp: '2026-08-24T18:26:08.000Z', actor: 'Ravi Sharma' },
          { action: 'Trip completed – rider raised a dispute', timestamp: '2026-08-24T19:04:48.000Z', actor: 'Oliver Grant' },
        ],
      },

      {
        _id: 'trip003',
        reference: 'TRP-2026-447918',
        status: TRIP_STATUS.CANCELLED,
        driverId: 'driver002',
        driverName: 'Marcus Bennett',
        vehicleId: 'vehicle002',
        vehiclePlate: 'MA23 XRT',
        riderName: 'Priya Nair',
        assignmentMode: ASSIGNMENT_RULE.MANUAL,
        requestedAt: '2026-08-22T09:41:00.000Z',
        acceptedAt: '2026-08-22T09:42:10.000Z',
        startedAt: null,
        completedAt: null,
        cancelledAt: '2026-08-22T09:49:35.000Z',
        cancelledBy: 'Rider',
        pickup: { address: 'Spinningfields, Hardman Square', lat: 53.4794, lng: -2.2515 },
        dropoff: { address: 'Manchester Airport Terminal 2', lat: 53.3679, lng: -2.2729 },
        distanceKm: 0,
        durationMin: 0,
        waitingMin: 7.4,
        fare: 9.0,
        surgeApplied: 1.0,
        paymentMethod: 'Card',
        rating: null,
        route: [{ lat: 53.4794, lng: -2.2515, at: '2026-08-22T09:47:00.000Z', speedKph: 0 }],
        otpEvents: [
          { _id: 'otp009', type: OTP_EVENT_TYPE.GENERATED, code: '2094', at: '2026-08-22T09:42:12.000Z', actor: 'System' },
          { _id: 'otp010', type: OTP_EVENT_TYPE.DELIVERED, code: '2094', at: '2026-08-22T09:42:16.000Z', actor: 'SMS Gateway' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-08-22T09:41:00.000Z', actor: 'Priya Nair' },
          { action: 'Driver assigned manually by dispatcher', timestamp: '2026-08-22T09:42:05.000Z', actor: 'Operations Admin' },
          { action: 'Trip accepted by driver', timestamp: '2026-08-22T09:42:10.000Z', actor: 'Marcus Bennett' },
          { action: 'Trip cancelled by rider – cancellation fee charged', timestamp: '2026-08-22T09:49:35.000Z', actor: 'Priya Nair' },
        ],
      },
    ],

    // --------------------------------------------------------------
    // INCIDENTS
    // --------------------------------------------------------------

    incidents: [
      {
        _id: 'incident001',
        reference: 'INC-2026-0912',
        type: INCIDENT_TYPE.DAMAGE,
        severity: INCIDENT_SEVERITY.MEDIUM,
        status: INCIDENT_STATUS.INVESTIGATING,
        driverId: 'driver003',
        driverName: 'Ravi Sharma',
        vehicleId: 'vehicle003',
        vehiclePlate: 'MA21 PWQ',
        tripId: 'trip002',
        tripReference: 'TRP-2026-448022',
        reportedAt: '2026-08-24T19:20:00.000Z',
        reportedBy: 'Rider – Oliver Grant',
        location: 'Barlow Moor Road, Chorlton',
        description: 'Rear passenger door panel scraped against a bollard while parking at the drop-off point.',
        estimatedCost: 480.0,
        insuranceClaim: 'Not filed',
        resolvedAt: null,
        resolution: null,
      },

      {
        _id: 'incident002',
        reference: 'INC-2026-0844',
        type: INCIDENT_TYPE.SOS,
        severity: INCIDENT_SEVERITY.HIGH,
        status: INCIDENT_STATUS.RESOLVED,
        driverId: 'driver001',
        driverName: 'Ahsan Iqbal',
        vehicleId: 'vehicle001',
        vehiclePlate: 'MA22 KLD',
        tripId: 'trip001',
        tripReference: 'TRP-2026-448210',
        reportedAt: '2026-07-18T22:41:00.000Z',
        reportedBy: 'Driver – Ahsan Iqbal',
        location: 'Oxford Road, Manchester',
        description: 'Driver triggered the in-app SOS button after an aggressive passenger dispute. Support and police were notified.',
        estimatedCost: 0,
        insuranceClaim: 'Not applicable',
        resolvedAt: '2026-07-19T01:15:00.000Z',
        resolution: 'Police attended, passenger removed and permanently banned from the platform. Driver confirmed safe.',
      },

      {
        _id: 'incident003',
        reference: 'INC-2026-0731',
        type: INCIDENT_TYPE.ACCIDENT,
        severity: INCIDENT_SEVERITY.CRITICAL,
        status: INCIDENT_STATUS.CLOSED,
        driverId: 'driver003',
        driverName: 'Ravi Sharma',
        vehicleId: 'vehicle003',
        vehiclePlate: 'MA21 PWQ',
        tripId: null,
        tripReference: null,
        reportedAt: '2026-06-02T07:55:00.000Z',
        reportedBy: 'Driver – Ravi Sharma',
        location: 'M60 Junction 12',
        description: 'Multi-vehicle collision during heavy rain. No passengers on board. Vehicle recovered from the motorway.',
        estimatedCost: 6250.0,
        insuranceClaim: 'DL-CLAIM-2026-4471 (settled)',
        resolvedAt: '2026-07-14T12:00:00.000Z',
        resolution: 'Insurance settled in full. Vehicle repaired and re-inspected before returning to the market.',
      },
    ],

    // --------------------------------------------------------------
    // ADMIN NOTES
    // --------------------------------------------------------------

    adminNotes: [
      { _id: 'note001', text: 'Fleet owner moved to nearest-driver assignment after dispatch trial.', createdBy: 'Operations Admin', createdAt: '2026-08-12T11:06:00.000Z' },
      { _id: 'note002', text: 'Vehicle MA21 PWQ taken off the market pending gearbox repair.', createdBy: 'Fleet Compliance Admin', createdAt: '2026-08-24T08:10:00.000Z' },
      { _id: 'note003', text: 'Driver Ravi Sharma suspended pending damage investigation.', createdBy: 'Operations Admin', createdAt: '2026-08-25T09:02:00.000Z' },
    ],
  },

  {
    _id: 'carowner002',

    name: 'Sofia Rossi',

    companyName: 'Rossi Executive Cars',

    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

    email: 'sofia.rossi@example.com',

    phone: '+44 7700 900622',

    status: CAR_OWNER_STATUS.ACTIVE,

    ownerType: OWNER_TYPE.FLEET,

    city: 'London',

    country: 'United Kingdom',

    joinedAt: '2025-02-18T10:40:00.000Z',

    lastActive: '2026-09-01T07:10:00.000Z',

    performance: {
      averageRating: 4.7,
      acceptanceRate: 88,
      completionRate: 95,
      cancellationRate: 4.6,
      onTimeRate: 89,
      totalTrips: 2864,
      completedTrips: 2721,
      last30DaysTrips: 271,
    },

    earnings: {
      currency: 'GBP',
      totalEarned: 96320.4,
      pendingAmount: 4870.15,
      last30Days: 9420.8,
      commissionRate: 22,
    },

    assignment: {
      mode: ASSIGNMENT_RULE.ROUND_ROBIN,
      searchRadiusKm: 8,
      maxAssignmentAttempts: 4,
      reassignAfterSeconds: 25,
      allowDriverChoice: false,
      prioritiseHighRating: false,
      minimumDriverRating: 4.0,
      roundRobinResetHours: 12,
      lastUpdatedAt: '2026-07-30T09:15:00.000Z',
      lastUpdatedBy: 'Operations Admin',
    },

    vehicles: [
      {
        _id: 'vehicle005',
        make: 'BMW',
        model: '5 Series',
        year: 2023,
        plate: 'LN23 TQF',
        vin: 'WBA5A51050G229118',
        colour: 'Mineral White',
        seats: 4,
        category: VEHICLE_CATEGORY.LUXURY,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80',
        status: VEHICLE_STATUS.ACTIVE,
        assignedDriverId: 'driver005',
        totalTrips: 1180,
        rating: 4.8,
        earnings: 48210.0,
        approval: {
          status: 'approved',
          submittedAt: '2025-02-20T10:00:00.000Z',
          reviewedAt: '2025-02-21T09:00:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc016', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2025-02-20T10:02:00.000Z', expiresAt: null },
            {
              _id: 'doc017',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-01-05T08:00:00.000Z',
              expiresAt: '2027-01-05T00:00:00.000Z',
            },
            {
              _id: 'doc018',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-02-19T10:00:00.000Z',
              expiresAt: '2027-02-19T00:00:00.000Z',
            },
            {
              _id: 'doc019',
              name: 'TfL PHV Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-11-11T09:00:00.000Z',
              expiresAt: '2026-11-11T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'LN23 TQF', authority: 'DVLA', expiresAt: '2027-03-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Zurich', policyNumber: 'ZU-40028871', expiresAt: '2027-01-05T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-7788-1120', expiresAt: '2027-02-19T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'TfL-PHV-880214', expiresAt: '2026-11-11T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 74210,
          lastServiceAt: '2026-05-12T09:00:00.000Z',
          nextServiceDue: '2026-11-12T09:00:00.000Z',
          notes: 'No outstanding advisories.',
        },
        pricing: {
          baseFare: 11.0,
          perKm: 3.6,
          perMinute: 0.62,
          minimumFare: 22.0,
          surgeMultiplier: 1.5,
          cancellationFee: 10.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-06-20T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle006',
        make: 'Volkswagen',
        model: 'Caravelle',
        year: 2020,
        plate: 'LN20 HGD',
        vin: 'WV2ZZZ7HZLH018844',
        colour: 'Deep Black',
        seats: 8,
        category: VEHICLE_CATEGORY.VAN,
        image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=640&q=80',
        status: VEHICLE_STATUS.SUSPENDED,
        assignedDriverId: 'driver006',
        totalTrips: 940,
        rating: 4.5,
        earnings: 31480.4,
        approval: {
          status: 'approved',
          submittedAt: '2025-02-20T10:20:00.000Z',
          reviewedAt: '2025-02-21T09:30:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc020', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2025-02-20T10:22:00.000Z', expiresAt: null },
            {
              _id: 'doc021',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.EXPIRED,
              uploadedAt: '2025-08-14T08:00:00.000Z',
              expiresAt: '2026-08-14T00:00:00.000Z',
            },
            {
              _id: 'doc022',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-03-30T10:00:00.000Z',
              expiresAt: '2027-03-30T00:00:00.000Z',
            },
            {
              _id: 'doc023',
              name: 'TfL PHV Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-10-02T09:00:00.000Z',
              expiresAt: '2026-10-02T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: '2026-08-15T00:05:00.000Z',
          autoSuspendReason: 'Motor insurance certificate expired on 14 Aug 2026',
          registration: { number: 'LN20 HGD', authority: 'DVLA', expiresAt: '2027-01-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'LV=', policyNumber: 'LV-22004488', expiresAt: '2026-08-14T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRED },
          mot: { certificateNumber: 'MOT-3311-9902', expiresAt: '2027-03-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'TfL-PHV-771093', expiresAt: '2026-10-02T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRING_SOON },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.GROUNDED,
          offMarket: true,
          offMarketReason: 'Auto-suspended – insurance expired',
          offMarketSince: '2026-08-15T00:05:00.000Z',
          odometerKm: 214760,
          lastServiceAt: '2026-04-08T09:00:00.000Z',
          nextServiceDue: '2026-10-08T09:00:00.000Z',
          notes: 'Grounded automatically by the compliance engine. Awaiting renewed insurance certificate.',
        },
        pricing: {
          baseFare: 6.5,
          perKm: 2.4,
          perMinute: 0.38,
          minimumFare: 13.0,
          surgeMultiplier: 1.7,
          cancellationFee: 7.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-05-02T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle007',
        make: 'Tesla',
        model: 'Model 3',
        year: 2024,
        plate: 'LN24 EVX',
        vin: '5YJ3E1EA7PF447120',
        colour: 'Midnight Silver',
        seats: 4,
        category: VEHICLE_CATEGORY.COMFORT,
        image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80',
        status: VEHICLE_STATUS.CHANGES_REQUESTED,
        assignedDriverId: null,
        totalTrips: 0,
        rating: 0,
        earnings: 0,
        approval: {
          status: 'changes_requested',
          submittedAt: '2026-08-19T13:10:00.000Z',
          reviewedAt: '2026-08-21T10:30:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: 'Insurance certificate is illegible and does not show private-hire cover. Please re-upload a clear copy.',
          documents: [
            { _id: 'doc024', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2026-08-19T13:11:00.000Z', expiresAt: null },
            {
              _id: 'doc025',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.REJECTED,
              uploadedAt: '2026-08-19T13:13:00.000Z',
              expiresAt: '2027-08-19T00:00:00.000Z',
            },
            {
              _id: 'doc026',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-08-19T13:15:00.000Z',
              expiresAt: '2027-07-30T00:00:00.000Z',
            },
            {
              _id: 'doc027',
              name: 'TfL PHV Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-19T13:17:00.000Z',
              expiresAt: '2027-08-19T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'LN24 EVX', authority: 'DVLA', expiresAt: '2027-07-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Hastings Direct', policyNumber: 'HD-99002145', expiresAt: '2027-08-19T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-6620-3341', expiresAt: '2027-07-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'TfL-PHV-902288', expiresAt: '2027-08-19T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 4210,
          lastServiceAt: null,
          nextServiceDue: '2027-02-19T09:00:00.000Z',
          notes: 'Awaiting corrected documents before onboarding.',
        },
        pricing: {
          baseFare: 4.75,
          perKm: 1.8,
          perMinute: 0.29,
          minimumFare: 8.5,
          surgeMultiplier: 2.2,
          cancellationFee: 5.0,
          reviewStatus: PRICING_REVIEW_STATUS.FLAGGED,
          lastReviewedAt: null,
          reviewedBy: null,
        },
      },
    ],

    drivers: [
      {
        _id: 'driver005',
        name: 'Elena Petrova',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        email: 'elena.petrova@example.com',
        phone: '+44 7700 900641',
        status: DRIVER_STATUS.ACTIVE,
        onlineStatus: DRIVER_ONLINE_STATUS.ON_TRIP,
        assignedVehicleId: 'vehicle005',
        joinedAt: '2025-02-25T09:00:00.000Z',
        lastActive: '2026-09-01T08:58:00.000Z',
        location: { lat: 51.5074, lng: -0.1278, area: 'Westminster', updatedAt: '2026-09-01T08:58:00.000Z' },
        approval: {
          status: 'approved',
          submittedAt: '2025-02-22T09:00:00.000Z',
          reviewedAt: '2025-02-24T14:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'PETRO880412EP4KL',
            class: 'Full UK – Category B',
            issuedAt: '2017-04-12T00:00:00.000Z',
            expiresAt: '2027-04-12T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-018844',
            checkedAt: '2025-02-24T10:00:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/women/68.jpg',
            uploadedAt: '2025-02-22T09:04:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc014',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-02-22T09:02:00.000Z',
              expiresAt: '2027-04-12T00:00:00.000Z',
            },
            {
              _id: 'ddoc015',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-02-22T09:05:00.000Z',
              expiresAt: '2028-02-24T00:00:00.000Z',
            },
            {
              _id: 'ddoc016',
              name: 'TfL Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-02-22T09:07:00.000Z',
              expiresAt: '2028-02-01T00:00:00.000Z',
            },
          ],
        },
        performance: {
          rating: 4.8,
          totalRatings: 1102,
          totalTrips: 1180,
          completedTrips: 1148,
          cancelledTrips: 32,
          acceptanceRate: 92,
          completionRate: 97,
          onTimeRate: 92,
          last30DaysTrips: 118,
          complaints: 3,
        },
      },

      {
        _id: 'driver006',
        name: 'Tomasz Nowak',
        avatar: 'https://randomuser.me/api/portraits/men/86.jpg',
        email: 'tomasz.nowak@example.com',
        phone: '+44 7700 900648',
        status: DRIVER_STATUS.ACTIVE,
        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,
        assignedVehicleId: 'vehicle006',
        joinedAt: '2025-04-02T09:00:00.000Z',
        lastActive: '2026-08-14T21:30:00.000Z',
        location: { lat: 51.5155, lng: -0.0922, area: 'City of London', updatedAt: '2026-08-14T21:30:00.000Z' },
        approval: {
          status: 'approved',
          submittedAt: '2025-03-30T09:00:00.000Z',
          reviewedAt: '2025-04-01T13:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'NOWAK790623TN6MN',
            class: 'Full UK – Category B',
            issuedAt: '2015-06-23T00:00:00.000Z',
            expiresAt: '2026-09-23T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-030117',
            checkedAt: '2025-04-01T09:30:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/86.jpg',
            uploadedAt: '2025-03-30T09:04:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc017',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-03-30T09:02:00.000Z',
              expiresAt: '2026-09-23T00:00:00.000Z',
            },
            {
              _id: 'ddoc018',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-03-30T09:05:00.000Z',
              expiresAt: '2028-04-01T00:00:00.000Z',
            },
          ],
        },
        performance: {
          rating: 4.5,
          totalRatings: 880,
          totalTrips: 940,
          completedTrips: 896,
          cancelledTrips: 44,
          acceptanceRate: 84,
          completionRate: 95,
          onTimeRate: 86,
          last30DaysTrips: 22,
          complaints: 6,
        },
      },

      {
        _id: 'driver007',
        name: 'Grace Adeyemi',
        avatar: 'https://randomuser.me/api/portraits/women/9.jpg',
        email: 'grace.adeyemi@example.com',
        phone: '+44 7700 900655',
        status: DRIVER_STATUS.REJECTED,
        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,
        assignedVehicleId: null,
        joinedAt: '2026-08-10T10:00:00.000Z',
        lastActive: '2026-08-20T12:00:00.000Z',
        location: { lat: 51.4816, lng: -0.191, area: 'Battersea', updatedAt: '2026-08-20T12:00:00.000Z' },
        approval: {
          status: 'rejected',
          submittedAt: '2026-08-10T10:15:00.000Z',
          reviewedAt: '2026-08-18T16:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: 'Background check returned an unspent driving conviction within the last 3 years.',
          licence: {
            number: 'ADEYE910219GA3PQ',
            class: 'Full UK – Category B',
            issuedAt: '2020-02-19T00:00:00.000Z',
            expiresAt: '2030-02-19T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.REJECTED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2026-664012',
            checkedAt: '2026-08-17T11:00:00.000Z',
            result: 'Disclosure found – TT99 endorsement',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/women/9.jpg',
            uploadedAt: '2026-08-10T10:19:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc019',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-08-10T10:16:00.000Z',
              expiresAt: '2030-02-19T00:00:00.000Z',
            },
            { _id: 'ddoc020', name: 'DBS Enhanced Certificate', type: 'Background', status: DOCUMENT_STATUS.REJECTED, uploadedAt: '2026-08-10T10:18:00.000Z', expiresAt: null },
          ],
        },
        performance: {
          rating: 0,
          totalRatings: 0,
          totalTrips: 0,
          completedTrips: 0,
          cancelledTrips: 0,
          acceptanceRate: 0,
          completionRate: 0,
          onTimeRate: 0,
          last30DaysTrips: 0,
          complaints: 0,
        },
      },
    ],

    trips: [
      {
        _id: 'trip004',
        reference: 'TRP-2026-449120',
        status: TRIP_STATUS.COMPLETED,
        driverId: 'driver005',
        driverName: 'Elena Petrova',
        vehicleId: 'vehicle005',
        vehiclePlate: 'LN23 TQF',
        riderName: 'Charles Whitfield',
        assignmentMode: ASSIGNMENT_RULE.ROUND_ROBIN,
        requestedAt: '2026-08-30T06:40:00.000Z',
        acceptedAt: '2026-08-30T06:40:22.000Z',
        startedAt: '2026-08-30T06:52:05.000Z',
        completedAt: '2026-08-30T07:38:44.000Z',
        pickup: { address: 'Mayfair, Grosvenor Square', lat: 51.5112, lng: -0.1503 },
        dropoff: { address: 'London Heathrow Terminal 5', lat: 51.4723, lng: -0.4886 },
        distanceKm: 31.6,
        durationMin: 46.6,
        waitingMin: 1.4,
        fare: 128.5,
        surgeApplied: 1.2,
        paymentMethod: 'Card',
        rating: 5,
        route: [
          { lat: 51.5112, lng: -0.1503, at: '2026-08-30T06:52:05.000Z', speedKph: 0 },
          { lat: 51.4998, lng: -0.2201, at: '2026-08-30T07:04:18.000Z', speedKph: 46 },
          { lat: 51.4881, lng: -0.3204, at: '2026-08-30T07:18:52.000Z', speedKph: 88 },
          { lat: 51.4779, lng: -0.4211, at: '2026-08-30T07:29:31.000Z', speedKph: 94 },
          { lat: 51.4723, lng: -0.4886, at: '2026-08-30T07:38:44.000Z', speedKph: 0 },
        ],
        otpEvents: [
          { _id: 'otp011', type: OTP_EVENT_TYPE.GENERATED, code: '9033', at: '2026-08-30T06:40:24.000Z', actor: 'System' },
          { _id: 'otp012', type: OTP_EVENT_TYPE.DELIVERED, code: '9033', at: '2026-08-30T06:40:29.000Z', actor: 'SMS Gateway' },
          { _id: 'otp013', type: OTP_EVENT_TYPE.VERIFIED, code: '9033', at: '2026-08-30T06:52:02.000Z', actor: 'Elena Petrova' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-08-30T06:40:00.000Z', actor: 'Charles Whitfield' },
          { action: 'Driver assigned via round-robin rule', timestamp: '2026-08-30T06:40:18.000Z', actor: 'System' },
          { action: 'Trip accepted by driver', timestamp: '2026-08-30T06:40:22.000Z', actor: 'Elena Petrova' },
          { action: 'Start OTP verified', timestamp: '2026-08-30T06:52:02.000Z', actor: 'Elena Petrova' },
          { action: 'Trip completed and fare paid', timestamp: '2026-08-30T07:38:44.000Z', actor: 'System' },
        ],
      },
    ],

    incidents: [
      {
        _id: 'incident004',
        reference: 'INC-2026-0901',
        type: INCIDENT_TYPE.BREAKDOWN,
        severity: INCIDENT_SEVERITY.LOW,
        status: INCIDENT_STATUS.RESOLVED,
        driverId: 'driver006',
        driverName: 'Tomasz Nowak',
        vehicleId: 'vehicle006',
        vehiclePlate: 'LN20 HGD',
        tripId: null,
        tripReference: null,
        reportedAt: '2026-08-11T14:05:00.000Z',
        reportedBy: 'Driver – Tomasz Nowak',
        location: 'A40 Westway, London',
        description: 'Alternator failure caused the vehicle to lose power. Passengers were transferred to a replacement vehicle.',
        estimatedCost: 720.0,
        insuranceClaim: 'Not filed',
        resolvedAt: '2026-08-13T16:30:00.000Z',
        resolution: 'Alternator replaced. Vehicle re-inspected and returned to service.',
      },
    ],

    adminNotes: [
      { _id: 'note004', text: 'Vehicle LN20 HGD auto-suspended by the compliance engine after insurance expiry.', createdBy: 'System', createdAt: '2026-08-15T00:05:00.000Z' },
      {
        _id: 'note005',
        text: 'Tesla Model 3 onboarding returned to owner for a legible insurance certificate.',
        createdBy: 'Fleet Compliance Admin',
        createdAt: '2026-08-21T10:32:00.000Z',
      },
    ],
  },

  {
    _id: 'carowner003',

    name: 'Daniel Okafor',

    companyName: null,

    avatar: 'https://randomuser.me/api/portraits/men/64.jpg',

    email: 'daniel.okafor@example.com',

    phone: '+44 7700 900733',

    status: CAR_OWNER_STATUS.SUSPENDED,

    ownerType: OWNER_TYPE.INDIVIDUAL,

    city: 'Birmingham',

    country: 'United Kingdom',

    joinedAt: '2025-06-09T14:20:00.000Z',

    lastActive: '2026-08-19T13:05:00.000Z',

    suspension: {
      reason: 'Two vehicles operating with expired documents and an unresolved accident claim.',
      suspendedAt: '2026-08-20T09:00:00.000Z',
      suspendedBy: 'Compliance Admin',
      reviewAt: '2026-09-20T09:00:00.000Z',
    },

    performance: {
      averageRating: 4.1,
      acceptanceRate: 71,
      completionRate: 89,
      cancellationRate: 8.4,
      onTimeRate: 74,
      totalTrips: 812,
      completedTrips: 723,
      last30DaysTrips: 34,
    },

    earnings: {
      currency: 'GBP',
      totalEarned: 21480.9,
      pendingAmount: 0,
      last30Days: 1120.5,
      commissionRate: 18,
    },

    assignment: {
      mode: ASSIGNMENT_RULE.MANUAL,
      searchRadiusKm: 4,
      maxAssignmentAttempts: 2,
      reassignAfterSeconds: 30,
      allowDriverChoice: true,
      prioritiseHighRating: false,
      minimumDriverRating: 3.8,
      roundRobinResetHours: 24,
      lastUpdatedAt: '2026-08-20T09:05:00.000Z',
      lastUpdatedBy: 'Compliance Admin',
    },

    vehicles: [
      {
        _id: 'vehicle008',
        make: 'Vauxhall',
        model: 'Insignia',
        year: 2019,
        plate: 'BX19 OKN',
        vin: 'W0LGT6EM4K1044821',
        colour: 'Sovereign Silver',
        seats: 4,
        category: VEHICLE_CATEGORY.ECONOMY,
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&q=80',
        status: VEHICLE_STATUS.SUSPENDED,
        assignedDriverId: 'driver008',
        totalTrips: 604,
        rating: 4.2,
        earnings: 15420.4,
        approval: {
          status: 'approved',
          submittedAt: '2025-06-10T09:00:00.000Z',
          reviewedAt: '2025-06-12T11:00:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc028', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2025-06-10T09:02:00.000Z', expiresAt: null },
            {
              _id: 'doc029',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-01-30T08:00:00.000Z',
              expiresAt: '2026-09-12T00:00:00.000Z',
            },
            { _id: 'doc030', name: 'MOT Certificate', type: 'MOT', status: DOCUMENT_STATUS.EXPIRED, uploadedAt: '2025-08-05T10:00:00.000Z', expiresAt: '2026-08-05T00:00:00.000Z' },
            {
              _id: 'doc031',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-07-01T09:00:00.000Z',
              expiresAt: '2026-09-08T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: '2026-08-06T00:05:00.000Z',
          autoSuspendReason: 'MOT certificate expired on 05 Aug 2026',
          registration: { number: 'BX19 OKN', authority: 'DVLA', expiresAt: '2026-12-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Churchill', policyNumber: 'CH-11220988', expiresAt: '2026-09-12T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRING_SOON },
          mot: { certificateNumber: 'MOT-2200-9911', expiresAt: '2026-08-05T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRED },
          phvLicence: { number: 'PHV-BHM-22014', expiresAt: '2026-09-08T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRING_SOON },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.GROUNDED,
          offMarket: true,
          offMarketReason: 'Auto-suspended – MOT expired',
          offMarketSince: '2026-08-06T00:05:00.000Z',
          odometerKm: 241300,
          lastServiceAt: '2026-01-19T09:00:00.000Z',
          nextServiceDue: '2026-07-19T09:00:00.000Z',
          notes: 'Service overdue by more than a month and MOT lapsed. Vehicle grounded automatically.',
        },
        pricing: {
          baseFare: 2.9,
          perKm: 1.15,
          perMinute: 0.18,
          minimumFare: 5.5,
          surgeMultiplier: 1.4,
          cancellationFee: 3.5,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-04-11T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle009',
        make: 'Skoda',
        model: 'Octavia',
        year: 2020,
        plate: 'BX20 DVA',
        vin: 'TMBJJ7NE0L0088412',
        colour: 'Race Blue',
        seats: 4,
        category: VEHICLE_CATEGORY.ECONOMY,
        image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=640&q=80',
        status: VEHICLE_STATUS.REJECTED,
        assignedDriverId: null,
        totalTrips: 208,
        rating: 3.9,
        earnings: 6060.5,
        approval: {
          status: 'rejected',
          submittedAt: '2026-07-28T11:00:00.000Z',
          reviewedAt: '2026-08-02T15:20:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: 'Vehicle exceeds the maximum age for the Economy category and the submitted V5C does not list this owner as the registered keeper.',
          documents: [
            { _id: 'doc032', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.REJECTED, uploadedAt: '2026-07-28T11:02:00.000Z', expiresAt: null },
            {
              _id: 'doc033',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-07-28T11:04:00.000Z',
              expiresAt: '2027-07-20T00:00:00.000Z',
            },
            {
              _id: 'doc034',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-07-28T11:06:00.000Z',
              expiresAt: '2027-06-14T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: false,
          autoSuspendedAt: null,
          registration: { number: 'BX20 DVA', authority: 'DVLA', expiresAt: '2027-05-31T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Esure', policyNumber: 'ES-66008841', expiresAt: '2027-07-20T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-8801-2200', expiresAt: '2027-06-14T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: null, expiresAt: null, status: COMPLIANCE_STATUS.MISSING },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: true,
          offMarketReason: 'Approval rejected',
          offMarketSince: '2026-08-02T15:20:00.000Z',
          odometerKm: 168420,
          lastServiceAt: '2026-05-06T09:00:00.000Z',
          nextServiceDue: '2026-11-06T09:00:00.000Z',
          notes: 'Cannot return to the market until ownership documents are corrected.',
        },
        pricing: {
          baseFare: 2.6,
          perKm: 1.05,
          perMinute: 0.16,
          minimumFare: 5.0,
          surgeMultiplier: 1.5,
          cancellationFee: 3.5,
          reviewStatus: PRICING_REVIEW_STATUS.PENDING,
          lastReviewedAt: null,
          reviewedBy: null,
        },
      },
    ],

    drivers: [
      {
        _id: 'driver008',
        name: 'Daniel Okafor',
        avatar: 'https://randomuser.me/api/portraits/men/64.jpg',
        email: 'daniel.okafor@example.com',
        phone: '+44 7700 900733',
        status: DRIVER_STATUS.SUSPENDED,
        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,
        assignedVehicleId: 'vehicle008',
        joinedAt: '2025-06-09T14:20:00.000Z',
        lastActive: '2026-08-19T13:05:00.000Z',
        location: { lat: 52.4862, lng: -1.8904, area: 'Birmingham City Centre', updatedAt: '2026-08-19T13:05:00.000Z' },
        suspension: {
          reason: 'Owner-driver suspended alongside the account while document lapses are resolved.',
          suspendedAt: '2026-08-20T09:00:00.000Z',
          suspendedBy: 'Compliance Admin',
          reviewAt: '2026-09-20T09:00:00.000Z',
        },
        approval: {
          status: 'approved',
          submittedAt: '2025-06-09T14:30:00.000Z',
          reviewedAt: '2025-06-11T10:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'OKAFO840915DO8RS',
            class: 'Full UK – Category B',
            issuedAt: '2014-09-15T00:00:00.000Z',
            expiresAt: '2026-09-15T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-041209',
            checkedAt: '2025-06-11T09:00:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/64.jpg',
            uploadedAt: '2025-06-09T14:34:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc021',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-06-09T14:31:00.000Z',
              expiresAt: '2026-09-15T00:00:00.000Z',
            },
            {
              _id: 'ddoc022',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-06-09T14:33:00.000Z',
              expiresAt: '2028-06-11T00:00:00.000Z',
            },
            {
              _id: 'ddoc023',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.EXPIRED,
              uploadedAt: '2025-06-09T14:35:00.000Z',
              expiresAt: '2026-08-01T00:00:00.000Z',
            },
          ],
        },
        performance: {
          rating: 4.2,
          totalRatings: 560,
          totalTrips: 604,
          completedTrips: 548,
          cancelledTrips: 56,
          acceptanceRate: 74,
          completionRate: 91,
          onTimeRate: 77,
          last30DaysTrips: 21,
          complaints: 11,
        },
      },

      {
        _id: 'driver009',
        name: 'Peter Nwosu',
        avatar: 'https://randomuser.me/api/portraits/men/29.jpg',
        email: 'peter.nwosu@example.com',
        phone: '+44 7700 900740',
        status: DRIVER_STATUS.PENDING,
        onlineStatus: DRIVER_ONLINE_STATUS.OFFLINE,
        assignedVehicleId: null,
        joinedAt: '2026-08-28T09:30:00.000Z',
        lastActive: '2026-08-31T10:00:00.000Z',
        location: { lat: 52.4751, lng: -1.9026, area: 'Edgbaston', updatedAt: '2026-08-31T10:00:00.000Z' },
        approval: {
          status: 'pending',
          submittedAt: '2026-08-28T09:45:00.000Z',
          reviewedAt: null,
          reviewedBy: null,
          rejectionReason: null,
          licence: {
            number: 'NWOSU890502PN1TU',
            class: 'Full UK – Category B',
            issuedAt: '2019-05-02T00:00:00.000Z',
            expiresAt: '2029-05-02T00:00:00.000Z',
            status: DOCUMENT_STATUS.PENDING,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: { status: DOCUMENT_STATUS.PENDING, provider: 'DBS Enhanced Check', reference: 'DBS-2026-780114', checkedAt: null, result: 'Awaiting provider response' },
          photo: {
            status: DOCUMENT_STATUS.REJECTED,
            url: 'https://randomuser.me/api/portraits/men/29.jpg',
            uploadedAt: '2026-08-28T09:48:00.000Z',
            note: 'Photo is blurred and partially obscured. Re-upload requested.',
          },
          documents: [
            {
              _id: 'ddoc024',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-28T09:46:00.000Z',
              expiresAt: '2029-05-02T00:00:00.000Z',
            },
            { _id: 'ddoc025', name: 'DBS Enhanced Certificate', type: 'Background', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-28T09:47:00.000Z', expiresAt: null },
            { _id: 'ddoc026', name: 'Profile Photograph', type: 'Photo', status: DOCUMENT_STATUS.REJECTED, uploadedAt: '2026-08-28T09:48:00.000Z', expiresAt: null },
          ],
        },
        performance: {
          rating: 0,
          totalRatings: 0,
          totalTrips: 0,
          completedTrips: 0,
          cancelledTrips: 0,
          acceptanceRate: 0,
          completionRate: 0,
          onTimeRate: 0,
          last30DaysTrips: 0,
          complaints: 0,
        },
      },
    ],

    trips: [
      {
        _id: 'trip005',
        reference: 'TRP-2026-446012',
        status: TRIP_STATUS.COMPLETED,
        driverId: 'driver008',
        driverName: 'Daniel Okafor',
        vehicleId: 'vehicle008',
        vehiclePlate: 'BX19 OKN',
        riderName: 'Mia Fletcher',
        assignmentMode: ASSIGNMENT_RULE.MANUAL,
        requestedAt: '2026-08-19T12:20:00.000Z',
        acceptedAt: '2026-08-19T12:21:48.000Z',
        startedAt: '2026-08-19T12:31:02.000Z',
        completedAt: '2026-08-19T12:58:19.000Z',
        pickup: { address: 'Birmingham New Street Station', lat: 52.4778, lng: -1.8987 },
        dropoff: { address: 'Solihull, Touchwood Centre', lat: 52.4118, lng: -1.7776 },
        distanceKm: 13.2,
        durationMin: 27.3,
        waitingMin: 3.8,
        fare: 24.1,
        surgeApplied: 1.0,
        paymentMethod: 'Cash',
        rating: 4,
        route: [
          { lat: 52.4778, lng: -1.8987, at: '2026-08-19T12:31:02.000Z', speedKph: 0 },
          { lat: 52.4562, lng: -1.8541, at: '2026-08-19T12:39:44.000Z', speedKph: 44 },
          { lat: 52.4321, lng: -1.8112, at: '2026-08-19T12:49:10.000Z', speedKph: 52 },
          { lat: 52.4118, lng: -1.7776, at: '2026-08-19T12:58:19.000Z', speedKph: 0 },
        ],
        otpEvents: [
          { _id: 'otp014', type: OTP_EVENT_TYPE.GENERATED, code: '6612', at: '2026-08-19T12:21:50.000Z', actor: 'System' },
          { _id: 'otp015', type: OTP_EVENT_TYPE.DELIVERED, code: '6612', at: '2026-08-19T12:21:55.000Z', actor: 'SMS Gateway' },
          { _id: 'otp016', type: OTP_EVENT_TYPE.VERIFIED, code: '6612', at: '2026-08-19T12:31:00.000Z', actor: 'Daniel Okafor' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-08-19T12:20:00.000Z', actor: 'Mia Fletcher' },
          { action: 'Driver assigned manually by dispatcher', timestamp: '2026-08-19T12:21:40.000Z', actor: 'Operations Admin' },
          { action: 'Trip accepted by driver', timestamp: '2026-08-19T12:21:48.000Z', actor: 'Daniel Okafor' },
          { action: 'Start OTP verified', timestamp: '2026-08-19T12:31:00.000Z', actor: 'Daniel Okafor' },
          { action: 'Trip completed – cash collected', timestamp: '2026-08-19T12:58:19.000Z', actor: 'System' },
        ],
      },
    ],

    incidents: [
      {
        _id: 'incident005',
        reference: 'INC-2026-0688',
        type: INCIDENT_TYPE.ACCIDENT,
        severity: INCIDENT_SEVERITY.HIGH,
        status: INCIDENT_STATUS.OPEN,
        driverId: 'driver008',
        driverName: 'Daniel Okafor',
        vehicleId: 'vehicle008',
        vehiclePlate: 'BX19 OKN',
        tripId: 'trip005',
        tripReference: 'TRP-2026-446012',
        reportedAt: '2026-08-19T13:02:00.000Z',
        reportedBy: 'Rider – Mia Fletcher',
        location: 'Touchwood Centre car park, Solihull',
        description: 'Low-speed collision with a parked car while manoeuvring at drop-off. Third party details exchanged.',
        estimatedCost: 1840.0,
        insuranceClaim: 'CH-CLAIM-2026-8812 (open)',
        resolvedAt: null,
        resolution: null,
      },
    ],

    adminNotes: [
      {
        _id: 'note006',
        text: 'Account suspended after two vehicles were auto-grounded for expired documents.',
        createdBy: 'Compliance Admin',
        createdAt: '2026-08-20T09:02:00.000Z',
      },
      {
        _id: 'note007',
        text: 'Skoda Octavia rejected – V5C keeper mismatch and category age limit exceeded.',
        createdBy: 'Fleet Compliance Admin',
        createdAt: '2026-08-02T15:22:00.000Z',
      },
    ],
  },

  {
    _id: 'carowner004',

    name: 'Aisha Rahman',

    companyName: 'Rahman Rides',

    avatar: 'https://randomuser.me/api/portraits/women/52.jpg',

    email: 'aisha.rahman@example.com',

    phone: '+44 7700 900811',

    status: CAR_OWNER_STATUS.ACTIVE,

    ownerType: OWNER_TYPE.FLEET,

    city: 'Leeds',

    country: 'United Kingdom',

    joinedAt: '2025-09-30T08:00:00.000Z',

    lastActive: '2026-09-01T06:30:00.000Z',

    performance: {
      averageRating: 4.6,
      acceptanceRate: 90,
      completionRate: 96,
      cancellationRate: 3.8,
      onTimeRate: 90,
      totalTrips: 1542,
      completedTrips: 1480,
      last30DaysTrips: 196,
    },

    earnings: {
      currency: 'GBP',
      totalEarned: 44210.6,
      pendingAmount: 1820.25,
      last30Days: 5980.4,
      commissionRate: 20,
    },

    assignment: {
      mode: ASSIGNMENT_RULE.NEAREST,
      searchRadiusKm: 5,
      maxAssignmentAttempts: 3,
      reassignAfterSeconds: 18,
      allowDriverChoice: true,
      prioritiseHighRating: true,
      minimumDriverRating: 4.4,
      roundRobinResetHours: 24,
      lastUpdatedAt: '2026-08-28T14:00:00.000Z',
      lastUpdatedBy: 'Operations Admin',
    },

    vehicles: [
      {
        _id: 'vehicle010',
        make: 'Hyundai',
        model: 'Ioniq',
        year: 2022,
        plate: 'LS22 RHN',
        vin: 'KMHC751CFNU220118',
        colour: 'Iron Grey',
        seats: 4,
        category: VEHICLE_CATEGORY.COMFORT,
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=640&q=80',
        status: VEHICLE_STATUS.ACTIVE,
        assignedDriverId: 'driver010',
        totalTrips: 921,
        rating: 4.7,
        earnings: 26410.2,
        approval: {
          status: 'approved',
          submittedAt: '2025-10-01T09:00:00.000Z',
          reviewedAt: '2025-10-02T10:20:00.000Z',
          reviewedBy: 'Fleet Compliance Admin',
          rejectionReason: null,
          documents: [
            { _id: 'doc035', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.VERIFIED, uploadedAt: '2025-10-01T09:02:00.000Z', expiresAt: null },
            {
              _id: 'doc036',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-06-11T08:00:00.000Z',
              expiresAt: '2027-06-11T00:00:00.000Z',
            },
            {
              _id: 'doc037',
              name: 'MOT Certificate',
              type: 'MOT',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-05-22T10:00:00.000Z',
              expiresAt: '2027-05-22T00:00:00.000Z',
            },
            {
              _id: 'doc038',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-10-01T09:04:00.000Z',
              expiresAt: '2026-09-30T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'LS22 RHN', authority: 'DVLA', expiresAt: '2027-09-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'NFU Mutual', policyNumber: 'NFU-30012288', expiresAt: '2027-06-11T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-5544-8812', expiresAt: '2027-05-22T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-LDS-51204', expiresAt: '2026-09-30T00:00:00.000Z', status: COMPLIANCE_STATUS.EXPIRING_SOON },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 96140,
          lastServiceAt: '2026-07-02T09:00:00.000Z',
          nextServiceDue: '2027-01-02T09:00:00.000Z',
          notes: 'Recently serviced. No advisories.',
        },
        pricing: {
          baseFare: 3.2,
          perKm: 1.3,
          perMinute: 0.2,
          minimumFare: 6.5,
          surgeMultiplier: 1.5,
          cancellationFee: 4.0,
          reviewStatus: PRICING_REVIEW_STATUS.APPROVED,
          lastReviewedAt: '2026-08-01T10:00:00.000Z',
          reviewedBy: 'Pricing Admin',
        },
      },

      {
        _id: 'vehicle011',
        make: 'Seat',
        model: 'Alhambra',
        year: 2021,
        plate: 'LS21 AHB',
        vin: 'VSSZZZ7NZM6021884',
        colour: 'Nevada White',
        seats: 6,
        category: VEHICLE_CATEGORY.XL,
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80',
        status: VEHICLE_STATUS.PENDING,
        assignedDriverId: null,
        totalTrips: 0,
        rating: 0,
        earnings: 0,
        approval: {
          status: 'pending',
          submittedAt: '2026-08-29T09:20:00.000Z',
          reviewedAt: null,
          reviewedBy: null,
          rejectionReason: null,
          documents: [
            { _id: 'doc039', name: 'V5C Logbook', type: 'Registration', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-29T09:21:00.000Z', expiresAt: null },
            {
              _id: 'doc040',
              name: 'Motor Insurance Certificate',
              type: 'Insurance',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-08-29T09:23:00.000Z',
              expiresAt: '2027-08-15T00:00:00.000Z',
            },
            { _id: 'doc041', name: 'MOT Certificate', type: 'MOT', status: DOCUMENT_STATUS.PENDING, uploadedAt: '2026-08-29T09:25:00.000Z', expiresAt: '2027-04-18T00:00:00.000Z' },
            {
              _id: 'doc042',
              name: 'Private Hire Vehicle Licence',
              type: 'PHV Licence',
              status: DOCUMENT_STATUS.PENDING,
              uploadedAt: '2026-08-29T09:27:00.000Z',
              expiresAt: '2027-08-29T00:00:00.000Z',
            },
          ],
        },
        compliance: {
          autoSuspend: true,
          autoSuspendedAt: null,
          registration: { number: 'LS21 AHB', authority: 'DVLA', expiresAt: '2027-04-30T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          insurance: { provider: 'Aviva', policyNumber: 'AV-77003321', expiresAt: '2027-08-15T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          mot: { certificateNumber: 'MOT-9911-4402', expiresAt: '2027-04-18T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
          phvLicence: { number: 'PHV-LDS-53880', expiresAt: '2027-08-29T00:00:00.000Z', status: COMPLIANCE_STATUS.VALID },
        },
        maintenance: {
          status: MAINTENANCE_STATUS.OPERATIONAL,
          offMarket: false,
          offMarketReason: null,
          offMarketSince: null,
          odometerKm: 88220,
          lastServiceAt: '2026-08-20T09:00:00.000Z',
          nextServiceDue: '2027-02-20T09:00:00.000Z',
          notes: 'Pre-onboarding inspection passed.',
        },
        pricing: {
          baseFare: 4.4,
          perKm: 1.75,
          perMinute: 0.26,
          minimumFare: 8.8,
          surgeMultiplier: 1.6,
          cancellationFee: 5.5,
          reviewStatus: PRICING_REVIEW_STATUS.PENDING,
          lastReviewedAt: null,
          reviewedBy: null,
        },
      },
    ],

    drivers: [
      {
        _id: 'driver010',
        name: 'Yusuf Rahman',
        avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
        email: 'yusuf.rahman@example.com',
        phone: '+44 7700 900822',
        status: DRIVER_STATUS.ACTIVE,
        onlineStatus: DRIVER_ONLINE_STATUS.ONLINE,
        assignedVehicleId: 'vehicle010',
        joinedAt: '2025-10-04T09:00:00.000Z',
        lastActive: '2026-09-01T08:55:00.000Z',
        location: { lat: 53.8008, lng: -1.5491, area: 'Leeds City Centre', updatedAt: '2026-09-01T08:55:00.000Z' },
        approval: {
          status: 'approved',
          submittedAt: '2025-10-01T09:30:00.000Z',
          reviewedAt: '2025-10-03T11:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'RAHMA950728YR5VW',
            class: 'Full UK – Category B',
            issuedAt: '2020-07-28T00:00:00.000Z',
            expiresAt: '2030-07-28T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2025-090441',
            checkedAt: '2025-10-03T09:30:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/men/45.jpg',
            uploadedAt: '2025-10-01T09:34:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc027',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-10-01T09:31:00.000Z',
              expiresAt: '2030-07-28T00:00:00.000Z',
            },
            {
              _id: 'ddoc028',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-10-01T09:33:00.000Z',
              expiresAt: '2028-10-03T00:00:00.000Z',
            },
            {
              _id: 'ddoc029',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2025-10-01T09:35:00.000Z',
              expiresAt: '2028-09-30T00:00:00.000Z',
            },
          ],
        },
        performance: {
          rating: 4.7,
          totalRatings: 864,
          totalTrips: 921,
          completedTrips: 894,
          cancelledTrips: 27,
          acceptanceRate: 93,
          completionRate: 97,
          onTimeRate: 91,
          last30DaysTrips: 112,
          complaints: 2,
        },
      },

      {
        _id: 'driver011',
        name: 'Chloe Baxter',
        avatar: 'https://randomuser.me/api/portraits/women/33.jpg',
        email: 'chloe.baxter@example.com',
        phone: '+44 7700 900829',
        status: DRIVER_STATUS.ACTIVE,
        onlineStatus: DRIVER_ONLINE_STATUS.ON_TRIP,
        assignedVehicleId: null,
        joinedAt: '2026-02-11T09:00:00.000Z',
        lastActive: '2026-09-01T08:59:00.000Z',
        location: { lat: 53.7938, lng: -1.5322, area: 'Harehills', updatedAt: '2026-09-01T08:59:00.000Z' },
        approval: {
          status: 'approved',
          submittedAt: '2026-02-08T09:00:00.000Z',
          reviewedAt: '2026-02-10T15:00:00.000Z',
          reviewedBy: 'Driver Compliance Admin',
          rejectionReason: null,
          licence: {
            number: 'BAXTE920316CB7XY',
            class: 'Full UK – Category B',
            issuedAt: '2018-03-16T00:00:00.000Z',
            expiresAt: '2028-03-16T00:00:00.000Z',
            status: DOCUMENT_STATUS.VERIFIED,
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=640&q=80',
          },
          background: {
            status: DOCUMENT_STATUS.VERIFIED,
            provider: 'DBS Enhanced Check',
            reference: 'DBS-2026-110284',
            checkedAt: '2026-02-10T10:00:00.000Z',
            result: 'Clear – no disclosures',
          },
          photo: {
            status: DOCUMENT_STATUS.VERIFIED,
            url: 'https://randomuser.me/api/portraits/women/33.jpg',
            uploadedAt: '2026-02-08T09:04:00.000Z',
            note: 'Matches licence photo.',
          },
          documents: [
            {
              _id: 'ddoc030',
              name: 'Driving Licence (Front)',
              type: 'Licence',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-02-08T09:02:00.000Z',
              expiresAt: '2028-03-16T00:00:00.000Z',
            },
            {
              _id: 'ddoc031',
              name: 'DBS Enhanced Certificate',
              type: 'Background',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-02-08T09:03:00.000Z',
              expiresAt: '2029-02-10T00:00:00.000Z',
            },
            {
              _id: 'ddoc032',
              name: 'PHV Driver Badge',
              type: 'Badge',
              status: DOCUMENT_STATUS.VERIFIED,
              uploadedAt: '2026-02-08T09:05:00.000Z',
              expiresAt: '2029-02-01T00:00:00.000Z',
            },
          ],
        },
        performance: {
          rating: 4.6,
          totalRatings: 588,
          totalTrips: 621,
          completedTrips: 599,
          cancelledTrips: 22,
          acceptanceRate: 89,
          completionRate: 96,
          onTimeRate: 88,
          last30DaysTrips: 84,
          complaints: 4,
        },
      },
    ],

    trips: [
      {
        _id: 'trip006',
        reference: 'TRP-2026-449802',
        status: TRIP_STATUS.ONGOING,
        driverId: 'driver011',
        driverName: 'Chloe Baxter',
        vehicleId: 'vehicle010',
        vehiclePlate: 'LS22 RHN',
        riderName: 'Adam Shaw',
        assignmentMode: ASSIGNMENT_RULE.NEAREST,
        requestedAt: '2026-09-01T08:44:00.000Z',
        acceptedAt: '2026-09-01T08:44:11.000Z',
        startedAt: '2026-09-01T08:51:30.000Z',
        completedAt: null,
        pickup: { address: 'Leeds Train Station, New Station Street', lat: 53.7955, lng: -1.5491 },
        dropoff: { address: 'Roundhay Park, Leeds', lat: 53.8377, lng: -1.4964 },
        distanceKm: 6.9,
        durationMin: 0,
        waitingMin: 1.2,
        fare: 0,
        surgeApplied: 1.3,
        paymentMethod: 'Card',
        rating: null,
        route: [
          { lat: 53.7955, lng: -1.5491, at: '2026-09-01T08:51:30.000Z', speedKph: 0 },
          { lat: 53.8104, lng: -1.5288, at: '2026-09-01T08:56:12.000Z', speedKph: 34 },
        ],
        otpEvents: [
          { _id: 'otp017', type: OTP_EVENT_TYPE.GENERATED, code: '3348', at: '2026-09-01T08:44:13.000Z', actor: 'System' },
          { _id: 'otp018', type: OTP_EVENT_TYPE.DELIVERED, code: '3348', at: '2026-09-01T08:44:17.000Z', actor: 'SMS Gateway' },
          { _id: 'otp019', type: OTP_EVENT_TYPE.VERIFIED, code: '3348', at: '2026-09-01T08:51:28.000Z', actor: 'Chloe Baxter' },
        ],
        timeline: [
          { action: 'Trip requested by rider', timestamp: '2026-09-01T08:44:00.000Z', actor: 'Adam Shaw' },
          { action: 'Driver assigned via nearest rule', timestamp: '2026-09-01T08:44:08.000Z', actor: 'System' },
          { action: 'Trip accepted by driver', timestamp: '2026-09-01T08:44:11.000Z', actor: 'Chloe Baxter' },
          { action: 'Start OTP verified', timestamp: '2026-09-01T08:51:28.000Z', actor: 'Chloe Baxter' },
        ],
      },
    ],

    incidents: [],

    adminNotes: [
      { _id: 'note008', text: 'Assignment switched to nearest-driver with a 4.4 minimum rating.', createdBy: 'Operations Admin', createdAt: '2026-08-28T14:02:00.000Z' },
    ],
  },
];

// ----------------------------------------------------------------------
// EXPIRY THRESHOLD
//
// Documents expiring inside this window are surfaced as
// "expiring soon" and are queued for auto suspension.
// ----------------------------------------------------------------------

export const EXPIRY_WARNING_DAYS = 30;

// ----------------------------------------------------------------------
// OWNER LOOKUP
// ----------------------------------------------------------------------

export function getCarOwnerById(id) {
  return CAR_OWNERS_DUMMY_DATA.find((owner) => owner._id === id);
}

// ----------------------------------------------------------------------
// VEHICLE HELPERS
// ----------------------------------------------------------------------

export function getAllVehicles(owners = CAR_OWNERS_DUMMY_DATA) {
  return owners.flatMap((owner) =>
    (owner.vehicles || []).map((vehicle) => ({
      ...vehicle,
      ownerId: owner._id,
      ownerName: owner.name,
      ownerAvatar: owner.avatar,
      ownerCity: owner.city,
    }))
  );
}

export function getPendingVehicles(owners = CAR_OWNERS_DUMMY_DATA) {
  return getAllVehicles(owners).filter((vehicle) => vehicle.status === VEHICLE_STATUS.PENDING || vehicle.status === VEHICLE_STATUS.CHANGES_REQUESTED);
}

// ----------------------------------------------------------------------
// DRIVER HELPERS
// ----------------------------------------------------------------------

export function getAllDrivers(owners = CAR_OWNERS_DUMMY_DATA) {
  return owners.flatMap((owner) =>
    (owner.drivers || []).map((driver) => ({
      ...driver,
      ownerId: owner._id,
      ownerName: owner.name,
      ownerCity: owner.city,
    }))
  );
}

export function getPendingDrivers(owners = CAR_OWNERS_DUMMY_DATA) {
  return getAllDrivers(owners).filter((driver) => driver.status === DRIVER_STATUS.PENDING);
}

// ----------------------------------------------------------------------
// TRIP / INCIDENT HELPERS
// ----------------------------------------------------------------------

export function getAllTrips(owners = CAR_OWNERS_DUMMY_DATA) {
  return owners.flatMap((owner) => (owner.trips || []).map((trip) => ({ ...trip, ownerId: owner._id, ownerName: owner.name })));
}

export function getAllIncidents(owners = CAR_OWNERS_DUMMY_DATA) {
  return owners.flatMap((owner) => (owner.incidents || []).map((incident) => ({ ...incident, ownerId: owner._id, ownerName: owner.name })));
}

// ----------------------------------------------------------------------
// DAYS UNTIL EXPIRY
//
// Returns null when there is no expiry date on the document.
// ----------------------------------------------------------------------

export function getDaysUntilExpiry(expiresAt, from = new Date()) {
  if (!expiresAt) {
    return null;
  }

  const target = new Date(expiresAt);

  if (Number.isNaN(target.getTime())) {
    return null;
  }

  return Math.ceil((target.getTime() - new Date(from).getTime()) / (1000 * 60 * 60 * 24));
}

// ----------------------------------------------------------------------
// COMPLIANCE STATUS FROM AN EXPIRY DATE
// ----------------------------------------------------------------------

export function resolveComplianceStatus(expiresAt, from = new Date()) {
  const days = getDaysUntilExpiry(expiresAt, from);

  if (days === null) {
    return COMPLIANCE_STATUS.MISSING;
  }

  if (days < 0) {
    return COMPLIANCE_STATUS.EXPIRED;
  }

  if (days <= EXPIRY_WARNING_DAYS) {
    return COMPLIANCE_STATUS.EXPIRING_SOON;
  }

  return COMPLIANCE_STATUS.VALID;
}

// ----------------------------------------------------------------------
// VEHICLE COMPLIANCE SUMMARY
//
// Flattens the compliance block into rows the tracking tab renders,
// and works out whether auto suspension should have fired.
// ----------------------------------------------------------------------

export function getVehicleComplianceItems(vehicle, from = new Date()) {
  const compliance = vehicle?.compliance || {};

  const definitions = [
    {
      key: 'registration',
      label: 'Vehicle Registration',
      icon: 'solar:document-text-bold',
      reference: compliance.registration?.number,
      issuer: compliance.registration?.authority,
    },
    { key: 'insurance', label: 'Motor Insurance', icon: 'solar:shield-check-bold', reference: compliance.insurance?.policyNumber, issuer: compliance.insurance?.provider },
    { key: 'mot', label: 'MOT Certificate', icon: 'solar:wrench-bold', reference: compliance.mot?.certificateNumber, issuer: 'DVSA' },
    { key: 'phvLicence', label: 'PHV Licence', icon: 'solar:card-bold', reference: compliance.phvLicence?.number, issuer: 'Local Authority' },
  ];

  return definitions.map((definition) => {
    const entry = compliance[definition.key] || {};

    const status = entry.expiresAt ? resolveComplianceStatus(entry.expiresAt, from) : entry.status || COMPLIANCE_STATUS.MISSING;

    return {
      ...definition,
      expiresAt: entry.expiresAt || null,
      daysRemaining: getDaysUntilExpiry(entry.expiresAt, from),
      status,
    };
  });
}

// ----------------------------------------------------------------------
// AUTO SUSPENSION CHECK
// ----------------------------------------------------------------------

export function shouldAutoSuspend(vehicle, from = new Date()) {
  if (!vehicle?.compliance?.autoSuspend) {
    return false;
  }

  return getVehicleComplianceItems(vehicle, from).some((item) => item.status === COMPLIANCE_STATUS.EXPIRED);
}

// ----------------------------------------------------------------------
// PRICING RULE LOOKUP + BREACH DETECTION
// ----------------------------------------------------------------------

export function getCategoryRule(category) {
  return CATEGORY_PRICING_RULES.find((rule) => rule.category === category);
}

export function getPricingBreaches(vehicle) {
  const rule = getCategoryRule(vehicle?.category);

  if (!rule || !vehicle?.pricing) {
    return [];
  }

  const checks = [
    { key: 'baseFare', label: 'Base Fare', value: vehicle.pricing.baseFare, band: rule.baseFare },
    { key: 'perKm', label: 'Price per km', value: vehicle.pricing.perKm, band: rule.perKm },
    { key: 'perMinute', label: 'Price per minute', value: vehicle.pricing.perMinute, band: rule.perMinute },
    { key: 'minimumFare', label: 'Minimum Fare', value: vehicle.pricing.minimumFare, band: rule.minimumFare },
  ];

  const breaches = checks
    .filter((check) => typeof check.value === 'number' && (check.value < check.band.min || check.value > check.band.max))
    .map((check) => ({
      ...check,
      direction: check.value < check.band.min ? 'below' : 'above',
    }));

  if (typeof vehicle.pricing.surgeMultiplier === 'number' && vehicle.pricing.surgeMultiplier > rule.maxSurge) {
    breaches.push({
      key: 'surgeMultiplier',
      label: 'Surge Multiplier',
      value: vehicle.pricing.surgeMultiplier,
      band: { min: 1, max: rule.maxSurge },
      direction: 'above',
    });
  }

  return breaches;
}

// ----------------------------------------------------------------------
// FLEET SUMMARY FOR A SINGLE OWNER
// ----------------------------------------------------------------------

export function getFleetSummary(owner, from = new Date()) {
  const vehicles = owner?.vehicles || [];

  const drivers = owner?.drivers || [];

  const complianceItems = vehicles.flatMap((vehicle) => getVehicleComplianceItems(vehicle, from));

  return {
    totalVehicles: vehicles.length,

    activeVehicles: vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.ACTIVE).length,

    pendingVehicles: vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.PENDING || vehicle.status === VEHICLE_STATUS.CHANGES_REQUESTED).length,

    suspendedVehicles: vehicles.filter((vehicle) => vehicle.status === VEHICLE_STATUS.SUSPENDED).length,

    offMarketVehicles: vehicles.filter((vehicle) => vehicle?.maintenance?.offMarket).length,

    inServiceVehicles: vehicles.filter((vehicle) => vehicle?.maintenance?.status === MAINTENANCE_STATUS.IN_SERVICE || vehicle?.maintenance?.status === MAINTENANCE_STATUS.GROUNDED)
      .length,

    totalDrivers: drivers.length,

    activeDrivers: drivers.filter((driver) => driver.status === DRIVER_STATUS.ACTIVE).length,

    pendingDrivers: drivers.filter((driver) => driver.status === DRIVER_STATUS.PENDING).length,

    suspendedDrivers: drivers.filter((driver) => driver.status === DRIVER_STATUS.SUSPENDED).length,

    onlineDrivers: drivers.filter((driver) => driver.onlineStatus === DRIVER_ONLINE_STATUS.ONLINE).length,

    onTripDrivers: drivers.filter((driver) => driver.onlineStatus === DRIVER_ONLINE_STATUS.ON_TRIP).length,

    expiredDocuments: complianceItems.filter((item) => item.status === COMPLIANCE_STATUS.EXPIRED).length,

    expiringDocuments: complianceItems.filter((item) => item.status === COMPLIANCE_STATUS.EXPIRING_SOON).length,

    pricingFlags: vehicles.filter((vehicle) => getPricingBreaches(vehicle).length > 0).length,

    openIncidents: (owner?.incidents || []).filter((incident) => incident.status === INCIDENT_STATUS.OPEN || incident.status === INCIDENT_STATUS.INVESTIGATING).length,
  };
}

// ----------------------------------------------------------------------
// DIRECTORY LEVEL STATS
// ----------------------------------------------------------------------

export function getCarOwnerStats(owners = CAR_OWNERS_DUMMY_DATA, from = new Date()) {
  const summaries = owners.map((owner) => getFleetSummary(owner, from));

  const total = (key) => summaries.reduce((sum, summary) => sum + summary[key], 0);

  return {
    totalOwners: owners.length,

    activeOwners: owners.filter((owner) => owner.status === CAR_OWNER_STATUS.ACTIVE).length,

    suspendedOwners: owners.filter((owner) => owner.status === CAR_OWNER_STATUS.SUSPENDED).length,

    totalVehicles: total('totalVehicles'),

    activeVehicles: total('activeVehicles'),

    pendingVehicles: total('pendingVehicles'),

    offMarketVehicles: total('offMarketVehicles'),

    totalDrivers: total('totalDrivers'),

    activeDrivers: total('activeDrivers'),

    pendingDrivers: total('pendingDrivers'),

    onlineDrivers: total('onlineDrivers'),

    onTripDrivers: total('onTripDrivers'),

    expiredDocuments: total('expiredDocuments'),

    expiringDocuments: total('expiringDocuments'),

    pricingFlags: total('pricingFlags'),

    openIncidents: total('openIncidents'),

    totalEarnings: owners.reduce((sum, owner) => sum + (owner?.earnings?.totalEarned || 0), 0),

    pendingEarnings: owners.reduce((sum, owner) => sum + (owner?.earnings?.pendingAmount || 0), 0),
  };
}
