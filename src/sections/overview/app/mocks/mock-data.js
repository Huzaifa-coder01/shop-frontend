import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------
// DASHBOARD KPI DATA
// ----------------------------------------------------------------------

export const DASHBOARD_KPIS = [
  {
    title: 'Bookings',
    total: 1284,
    percent: 12.8,
    icon: 'solar:calendar-mark-bold',
    color: 'primary',
    format: 'number',
  },
  {
    title: 'Gross Booking Value',
    total: 284650,
    percent: 18.4,
    icon: 'solar:wallet-money-bold',
    color: 'success',
    format: 'currency',
  },
  {
    title: 'Commission',
    total: 42750,
    percent: 14.7,
    icon: 'solar:dollar-minimalistic-bold',
    color: 'info',
    format: 'currency',
  },
  {
    title: 'Active Trips',
    total: 86,
    percent: 9.2,
    icon: 'solar:route-bold',
    color: 'warning',
    format: 'number',
  },
];

// ----------------------------------------------------------------------
// REVENUE DATA
// ----------------------------------------------------------------------
// gross = total booking value
// commission = platform commission
// net = gross - commission
// ----------------------------------------------------------------------

export const REVENUE_DATA = {
  day: [
    {
      label: '00:00',
      gross: 4200,
      commission: 630,
      net: 3570,
    },
    {
      label: '04:00',
      gross: 2800,
      commission: 420,
      net: 2380,
    },
    {
      label: '08:00',
      gross: 7500,
      commission: 1125,
      net: 6375,
    },
    {
      label: '12:00',
      gross: 11200,
      commission: 1680,
      net: 9520,
    },
    {
      label: '16:00',
      gross: 9800,
      commission: 1470,
      net: 8330,
    },
    {
      label: '20:00',
      gross: 15400,
      commission: 2310,
      net: 13090,
    },
  ],

  week: [
    {
      label: 'Mon',
      gross: 18400,
      commission: 2760,
      net: 15640,
    },
    {
      label: 'Tue',
      gross: 22100,
      commission: 3315,
      net: 18785,
    },
    {
      label: 'Wed',
      gross: 19700,
      commission: 2955,
      net: 16745,
    },
    {
      label: 'Thu',
      gross: 26400,
      commission: 3960,
      net: 22440,
    },
    {
      label: 'Fri',
      gross: 31200,
      commission: 4680,
      net: 26520,
    },
    {
      label: 'Sat',
      gross: 38500,
      commission: 5775,
      net: 32725,
    },
    {
      label: 'Sun',
      gross: 29600,
      commission: 4440,
      net: 25160,
    },
  ],

  month: [
    {
      label: '1',
      gross: 8200,
      commission: 1230,
      net: 6970,
    },
    {
      label: '5',
      gross: 11200,
      commission: 1680,
      net: 9520,
    },
    {
      label: '10',
      gross: 15800,
      commission: 2370,
      net: 13430,
    },
    {
      label: '15',
      gross: 14300,
      commission: 2145,
      net: 12155,
    },
    {
      label: '20',
      gross: 22100,
      commission: 3315,
      net: 18785,
    },
    {
      label: '25',
      gross: 27400,
      commission: 4110,
      net: 23290,
    },
    {
      label: '30',
      gross: 31500,
      commission: 4725,
      net: 26775,
    },
  ],

  custom: [
    {
      label: 'Aug 1',
      gross: 9200,
      commission: 1380,
      net: 7820,
    },
    {
      label: 'Aug 5',
      gross: 14200,
      commission: 2130,
      net: 12070,
    },
    {
      label: 'Aug 10',
      gross: 18500,
      commission: 2775,
      net: 15725,
    },
    {
      label: 'Aug 15',
      gross: 22400,
      commission: 3360,
      net: 19040,
    },
    {
      label: 'Aug 20',
      gross: 25100,
      commission: 3765,
      net: 21335,
    },
    {
      label: 'Aug 25',
      gross: 29200,
      commission: 4380,
      net: 24820,
    },
    {
      label: 'Aug 30',
      gross: 33800,
      commission: 5070,
      net: 28730,
    },
  ],
};

// ----------------------------------------------------------------------
// REVENUE BY STREAM
// ----------------------------------------------------------------------

export const REVENUE_STREAM_DATA = {
  property: 168450,
  vehicle: 116200,

  propertyBookings: 724,
  vehicleBookings: 560,

  propertyAverageBookingValue: 232.67,
  vehicleAverageBookingValue: 207.5,
};

// ----------------------------------------------------------------------
// OCCUPANCY & UTILISATION
// ----------------------------------------------------------------------

export const OCCUPANCY_DATA = {
  propertyOccupancy: 78,
  fleetUtilisation: 71,
  vehicleAvailability: 84,

  occupiedProperties: 342,
  totalProperties: 438,

  activeVehicles: 196,
  totalVehicles: 276,

  availableVehicles: 80,
  unavailableVehicles: 80,
};

// ----------------------------------------------------------------------
// BOOKING FUNNEL
// ----------------------------------------------------------------------

export const BOOKING_FUNNEL = [
  {
    stage: 'Search',
    count: 18240,
    icon: 'solar:magnifer-bold',
  },
  {
    stage: 'View',
    count: 12480,
    icon: 'solar:eye-bold',
  },
  {
    stage: 'Basket',
    count: 6840,
    icon: 'solar:cart-bold',
  },
  {
    stage: 'Paid',
    count: 4120,
    icon: 'solar:card-bold',
  },
];

// ----------------------------------------------------------------------
// TOP PERFORMING LISTINGS
// ----------------------------------------------------------------------

export const TOP_LISTINGS = [
  {
    id: 1,
    name: 'Luxury Downtown Apartment',
    type: 'Property',
    location: 'Lahore',
    bookings: 186,
    revenue: 38400,
    rating: 4.9,
    occupancy: 92,
  },
  {
    id: 2,
    name: 'Executive Business Suite',
    type: 'Property',
    location: 'Islamabad',
    bookings: 164,
    revenue: 35100,
    rating: 4.8,
    occupancy: 89,
  },
  {
    id: 3,
    name: 'Premium Family Villa',
    type: 'Property',
    location: 'Karachi',
    bookings: 148,
    revenue: 32700,
    rating: 4.9,
    occupancy: 86,
  },
  {
    id: 4,
    name: 'City View Residence',
    type: 'Property',
    location: 'Lahore',
    bookings: 132,
    revenue: 28400,
    rating: 4.7,
    occupancy: 82,
  },
  {
    id: 5,
    name: 'Modern Airport Apartment',
    type: 'Property',
    location: 'Islamabad',
    bookings: 119,
    revenue: 24600,
    rating: 4.8,
    occupancy: 79,
  },
];

// ----------------------------------------------------------------------
// TOP PERFORMING OWNERS
// ----------------------------------------------------------------------

export const TOP_OWNERS = [
  {
    id: 1,
    name: 'Ahmed Properties',
    bookings: 284,
    revenue: 62800,
    listings: 24,
  },
  {
    id: 2,
    name: 'Urban Living Group',
    bookings: 246,
    revenue: 54100,
    listings: 18,
  },
  {
    id: 3,
    name: 'Capital Homes',
    bookings: 218,
    revenue: 47600,
    listings: 16,
  },
  {
    id: 4,
    name: 'Prime Rentals',
    bookings: 194,
    revenue: 42100,
    listings: 14,
  },
  {
    id: 5,
    name: 'City Stay Holdings',
    bookings: 172,
    revenue: 38600,
    listings: 12,
  },
];

// ----------------------------------------------------------------------
// TOP PERFORMING CITIES
// ----------------------------------------------------------------------

export const TOP_CITIES = [
  {
    id: 1,
    name: 'Lahore',
    bookings: 482,
    revenue: 98400,
    listings: 126,
  },
  {
    id: 2,
    name: 'Islamabad',
    bookings: 374,
    revenue: 82100,
    listings: 98,
  },
  {
    id: 3,
    name: 'Karachi',
    bookings: 318,
    revenue: 71400,
    listings: 86,
  },
  {
    id: 4,
    name: 'Faisalabad',
    bookings: 184,
    revenue: 38200,
    listings: 54,
  },
  {
    id: 5,
    name: 'Multan',
    bookings: 126,
    revenue: 26800,
    listings: 41,
  },
];

// ----------------------------------------------------------------------
// CANCELLATION & REFUND MONITORING
// ----------------------------------------------------------------------

export const CANCELLATION_REFUND_DATA = {
  cancellationRate: 7.8,
  cancellationTarget: 8,

  refundRate: 4.6,
  refundTarget: 5,

  completedRate: 87.6,
  completedTarget: 85,

  totalBookings: 1284,
  cancelledBookings: 100,
  refundedBookings: 59,
  completedBookings: 1125,

  refundAmount: 12680,

  cancellationChange: -1.4,
  refundChange: -0.8,
};

// ----------------------------------------------------------------------
// USER GROWTH BY ROLE
// ----------------------------------------------------------------------

export const USER_GROWTH_DATA = {
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],

  series: [
    {
      name: 'Customers',
      color: 'success.main',
      data: [420, 510, 620, 580, 740, 820, 910, 1020],
    },
    {
      name: 'Drivers',
      color: 'info.main',
      data: [120, 145, 168, 194, 220, 246, 280, 312],
    },
    {
      name: 'Property Owners',
      color: 'warning.main',
      data: [84, 96, 112, 128, 143, 158, 176, 194],
    },
  ],
};

// ----------------------------------------------------------------------
// LIVE OPERATIONS
// ----------------------------------------------------------------------

export const ACTIVE_OPERATIONS = {
  activeDrivers: 86,
  activeTrips: 64,

  onlineDrivers: 94,
  offlineDrivers: 18,
  availableDrivers: 30,

  locations: [
    {
      id: 1,
      driver: 'Driver 01',
      driverId: 'DRV-001',
      status: 'On Trip',
      city: 'Lahore',
      tripId: 'TRIP-001',
      x: 18,
      y: 25,
    },
    {
      id: 2,
      driver: 'Driver 02',
      driverId: 'DRV-002',
      status: 'Available',
      city: 'Lahore',
      tripId: null,
      x: 35,
      y: 42,
    },
    {
      id: 3,
      driver: 'Driver 03',
      driverId: 'DRV-003',
      status: 'On Trip',
      city: 'Islamabad',
      tripId: 'TRIP-002',
      x: 52,
      y: 30,
    },
    {
      id: 4,
      driver: 'Driver 04',
      driverId: 'DRV-004',
      status: 'On Trip',
      city: 'Karachi',
      tripId: 'TRIP-003',
      x: 70,
      y: 55,
    },
    {
      id: 5,
      driver: 'Driver 05',
      driverId: 'DRV-005',
      status: 'Available',
      city: 'Islamabad',
      tripId: null,
      x: 82,
      y: 25,
    },
    {
      id: 6,
      driver: 'Driver 06',
      driverId: 'DRV-006',
      status: 'On Trip',
      city: 'Faisalabad',
      tripId: 'TRIP-004',
      x: 62,
      y: 76,
    },
    {
      id: 7,
      driver: 'Driver 07',
      driverId: 'DRV-007',
      status: 'Available',
      city: 'Multan',
      tripId: null,
      x: 28,
      y: 72,
    },
    {
      id: 8,
      driver: 'Driver 08',
      driverId: 'DRV-008',
      status: 'On Trip',
      city: 'Karachi',
      tripId: 'TRIP-005',
      x: 90,
      y: 68,
    },
  ],

  trips: [
    {
      id: 'TRIP-001',
      driver: 'Driver 01',
      status: 'In Progress',
      city: 'Lahore',
      x: 25,
      y: 36,
    },
    {
      id: 'TRIP-002',
      driver: 'Driver 03',
      status: 'In Progress',
      city: 'Islamabad',
      x: 58,
      y: 44,
    },
    {
      id: 'TRIP-003',
      driver: 'Driver 04',
      status: 'In Progress',
      city: 'Karachi',
      x: 76,
      y: 72,
    },
    {
      id: 'TRIP-004',
      driver: 'Driver 06',
      status: 'In Progress',
      city: 'Faisalabad',
      x: 43,
      y: 66,
    },
    {
      id: 'TRIP-005',
      driver: 'Driver 08',
      status: 'In Progress',
      city: 'Karachi',
      x: 86,
      y: 58,
    },
  ],
};

// ----------------------------------------------------------------------
// PAYMENT STATUS
// ----------------------------------------------------------------------

export const PAYMENT_STATUS_DATA = {
  series: [
    {
      label: 'Paid',
      value: 68,
    },
    {
      label: 'Pending',
      value: 21,
    },
    {
      label: 'Failed',
      value: 11,
    },
  ],

  failedRatePercent: 11,
  pendingRatePercent: 21,
  paidRatePercent: 68,
};

// ----------------------------------------------------------------------
// ALERTS & ACTION ITEMS
// ----------------------------------------------------------------------

export const ALERTS_DATA = [
  {
    id: 1,
    title: '12 bookings require manual review',
    type: 'warning',
    icon: 'solar:danger-triangle-bold',
  },
  {
    id: 2,
    title: '8 vehicles are currently offline',
    type: 'error',
    icon: 'solar:car-bold',
  },
  {
    id: 3,
    title: '5 refund requests awaiting approval',
    type: 'warning',
    icon: 'solar:restart-bold',
  },
  {
    id: 4,
    title: '3 property listings need verification',
    type: 'info',
    icon: 'solar:shield-check-bold',
  },
];

// ----------------------------------------------------------------------
// RECENT ACTIVITY
// ----------------------------------------------------------------------

export const RECENT_ACTIVITY = [
  {
    id: 1,
    title: 'New booking completed',
    description: 'Booking #BK-1082 was successfully paid.',
    time: '2 minutes ago',
    type: 'booking',
    icon: 'solar:calendar-mark-bold',
  },
  {
    id: 2,
    title: 'Driver started trip',
    description: 'Driver #DRV-248 started a new trip.',
    time: '8 minutes ago',
    type: 'trip',
    icon: 'solar:route-bold',
  },
  {
    id: 3,
    title: 'Property listed',
    description: 'A new property was added in Lahore.',
    time: '15 minutes ago',
    type: 'property',
    icon: 'solar:home-2-bold',
  },
  {
    id: 4,
    title: 'Refund processed',
    description: 'Refund #RF-4821 was successfully processed.',
    time: '21 minutes ago',
    type: 'refund',
    icon: 'solar:restart-bold',
  },
];

// ----------------------------------------------------------------------
// SUPER ADMIN DASHBOARD
// ----------------------------------------------------------------------

// Keeps relative timestamps fresh whenever the mock is loaded
const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60 * 1000).toISOString();

export const SUPER_ADMIN_KPIS = [
  {
    title: 'Platform GMV',
    total: 1842500,
    percent: 21.6,
    icon: 'solar:wallet-money-bold',
    color: 'success',
    format: 'currency',
  },
  {
    title: 'Cities Live',
    total: 8,
    percent: 14.3,
    icon: 'solar:buildings-2-bold',
    color: 'primary',
    format: 'number',
  },
  {
    title: 'Admin Users',
    total: 14,
    percent: 16.7,
    icon: 'solar:shield-user-bold',
    color: 'info',
    format: 'number',
  },
  {
    title: 'System Uptime',
    total: 99.98,
    percent: 0.02,
    icon: 'solar:wi-fi-router-bold',
    color: 'warning',
    format: 'percent',
  },
];

// ----------------------------------------------------------------------
// CITY PERFORMANCE
// ----------------------------------------------------------------------
// attachRate = % of stay bookings that also book a car
// commission = gmv x the city's commission rate
// ----------------------------------------------------------------------

export const CITY_PERFORMANCE = [
  {
    id: 1,
    name: 'Lahore',
    caption: 'Punjab',
    gmv: 548200,
    attachRate: 36.4,
    commission: 65784,
  },
  {
    id: 2,
    name: 'Karachi',
    caption: 'Sindh',
    gmv: 462900,
    attachRate: 29.8,
    commission: 55548,
  },
  {
    id: 3,
    name: 'Islamabad',
    caption: 'Capital Territory',
    gmv: 398600,
    attachRate: 41.2,
    commission: 51818,
  },
  {
    id: 4,
    name: 'Rawalpindi',
    caption: 'Punjab',
    gmv: 164300,
    attachRate: 27.5,
    commission: 18073,
  },
  {
    id: 5,
    name: 'Faisalabad',
    caption: 'Punjab',
    gmv: 128700,
    attachRate: 22.1,
    commission: 14157,
  },
  {
    id: 6,
    name: 'Multan',
    caption: 'Punjab',
    gmv: 86400,
    attachRate: 18.6,
    commission: 9504,
  },
];

// ----------------------------------------------------------------------
// GMV BY VERTICAL
// ----------------------------------------------------------------------

export const GMV_BY_VERTICAL = {
  series: [
    { label: 'Stays', value: 1012400 },
    { label: 'Cars', value: 498300 },
    { label: 'Combo', value: 331800 },
  ],
};

// ----------------------------------------------------------------------
// SYSTEM HEALTH
// ----------------------------------------------------------------------
// count = open incidents for that service
// ----------------------------------------------------------------------

export const SYSTEM_HEALTH = [
  {
    key: 'auth-api',
    title: 'Auth & API',
    subtitle: 'Operational · 182ms p95',
    count: 0,
    severity: 'success',
    icon: 'solar:lock-bold',
    path: paths.superAdminDashboard.auditLog,
  },
  {
    key: 'payments',
    title: 'Payments & Escrow',
    subtitle: 'Degraded · webhooks delayed',
    count: 1,
    severity: 'warning',
    icon: 'solar:card-transfer-bold',
    path: paths.superAdminDashboard.payments,
  },
  {
    key: 'booking-engine',
    title: 'Booking Engine',
    subtitle: 'Operational · 0.4% error rate',
    count: 0,
    severity: 'success',
    icon: 'solar:calendar-mark-bold',
    path: paths.superAdminDashboard.bookings,
  },
  {
    key: 'live-tracking',
    title: 'Live Tracking',
    subtitle: 'Outage · GPS feed down in 2 cities',
    count: 1,
    severity: 'error',
    icon: 'solar:map-point-wave-bold',
    path: paths.superAdminDashboard.drivers,
  },
  {
    key: 'notifications',
    title: 'Notifications',
    subtitle: 'Operational · SMS, email & push',
    count: 0,
    severity: 'success',
    icon: 'solar:bell-bing-bold',
    path: paths.superAdminDashboard.notifications,
  },
];

// ----------------------------------------------------------------------
// COMMISSION MASTER
// ----------------------------------------------------------------------

export const COMMISSION_MASTER = [
  {
    id: 1,
    name: 'Stays',
    caption: 'Property bookings · all cities',
    rate: 12,
    minFee: 5,
    status: 'Active',
    updatedAt: minutesAgo(60 * 24 * 40),
  },
  {
    id: 2,
    name: 'Cars',
    caption: 'Car rentals with driver · all cities',
    rate: 15,
    minFee: 3,
    status: 'Active',
    updatedAt: minutesAgo(60 * 3),
  },
  {
    id: 3,
    name: 'Combo',
    caption: 'Stay + car bundles · all cities',
    rate: 10,
    minFee: 8,
    status: 'Active',
    updatedAt: minutesAgo(60 * 24 * 40),
  },
  {
    id: 4,
    name: 'Stays · Islamabad',
    caption: 'City override',
    rate: 13,
    minFee: 5,
    status: 'Active',
    updatedAt: minutesAgo(60 * 24 * 12),
  },
  {
    id: 5,
    name: 'Long Stays',
    caption: 'Stays of 28+ nights · all cities',
    rate: 8,
    minFee: 20,
    status: 'Scheduled',
    updatedAt: minutesAgo(60 * 24 * 2),
  },
  {
    id: 6,
    name: 'Cars · Eid Peak',
    caption: 'Seasonal surcharge window',
    rate: 17,
    minFee: 3,
    status: 'Draft',
    updatedAt: minutesAgo(60 * 5),
  },
];

// ----------------------------------------------------------------------
// PLATFORM EVENTS
// ----------------------------------------------------------------------

export const PLATFORM_EVENTS = [
  {
    _id: 'evt-1',
    icon: 'solar:danger-triangle-bold',
    message: 'Live Tracking outage opened — GPS feed down in Multan and Faisalabad.',
    timestamp: minutesAgo(6),
  },
  {
    _id: 'evt-2',
    icon: 'solar:card-transfer-bold',
    message: 'Payment webhook latency above 5s threshold. Retries queued.',
    timestamp: minutesAgo(22),
  },
  {
    _id: 'evt-3',
    icon: 'solar:refresh-circle-bold',
    message: 'Release v4.12.0 deployed to production.',
    timestamp: minutesAgo(95),
  },
  {
    _id: 'evt-4',
    icon: 'solar:check-circle-bold',
    message: 'Nightly settlement completed — 2,318 payouts released.',
    timestamp: minutesAgo(60 * 7),
  },
  {
    _id: 'evt-5',
    icon: 'solar:buildings-2-bold',
    message: 'Peshawar went live — 38 listings and 21 cars onboarded.',
    timestamp: minutesAgo(60 * 26),
  },
  {
    _id: 'evt-6',
    icon: 'solar:history-bold',
    message: 'Database backup verified and archived.',
    timestamp: minutesAgo(60 * 30),
  },
];

// ----------------------------------------------------------------------
// MASTER AUDIT TRAIL
// ----------------------------------------------------------------------

export const MASTER_AUDIT_TRAIL = [
  {
    id: 1,
    name: 'Sarah Whitfield',
    caption: 'Super Admin',
    action: 'Updated commission rate',
    target: 'Cars · 14% → 15%',
    severity: 'High',
    timestamp: minutesAgo(60 * 3),
  },
  {
    id: 2,
    name: 'Omar Siddiqui',
    caption: 'Finance Manager',
    action: 'Issued manual refund',
    target: 'Booking #BK-20841 · $1,240',
    severity: 'High',
    timestamp: minutesAgo(60 * 4),
  },
  {
    id: 3,
    name: 'Sarah Whitfield',
    caption: 'Super Admin',
    action: 'Granted admin role',
    target: 'usman.tariq@newinsaf.pk',
    severity: 'Critical',
    timestamp: minutesAgo(60 * 6),
  },
  {
    id: 4,
    name: 'System',
    caption: 'Automation',
    action: 'Suspended account',
    target: 'Owner #OW-3317 · fraud flag',
    severity: 'High',
    timestamp: minutesAgo(60 * 9),
  },
  {
    id: 5,
    name: 'Priya Chandra',
    caption: 'Support Lead',
    action: 'Exported customer data',
    target: 'Customers CSV · 12,480 rows',
    severity: 'Medium',
    timestamp: minutesAgo(60 * 20),
  },
  {
    id: 6,
    name: 'Hamza Riaz',
    caption: 'Operations Manager',
    action: 'Launched city',
    target: 'Peshawar',
    severity: 'Medium',
    timestamp: minutesAgo(60 * 26),
  },
  {
    id: 7,
    name: 'Faisal Mirza',
    caption: 'Finance Manager',
    action: 'Released escrow',
    target: 'Payout #PO-9920 · $8,450',
    severity: 'High',
    timestamp: minutesAgo(60 * 31),
  },
  {
    id: 8,
    name: 'Sarah Whitfield',
    caption: 'Super Admin',
    action: 'Enforced 2FA policy',
    target: 'All admin accounts',
    severity: 'Critical',
    timestamp: minutesAgo(60 * 48),
  },
];
