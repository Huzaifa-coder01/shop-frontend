// ----------------------------------------------------------------------
// Cities & Zones — countries, cities, geo-fenced zones, seasonal rules
// and launch checklists.
//
// Zone polygons are percentage coordinates in a 0–100 schematic canvas
// rather than real lat/lng rings: the project has no Mapbox token
// (VITE_MAPBOX_API_KEY is unset), so zones are drawn as SVG over a
// schematic city grid. Swapping in real GeoJSON later only changes the
// renderer, not this shape.
// ----------------------------------------------------------------------

const MINUTE = 60 * 1000;
const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * MINUTE).toISOString();
const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * MINUTE).toISOString();

// ----------------------------------------------------------------------
// COUNTRIES
// ----------------------------------------------------------------------

export const COUNTRIES_DUMMY_DATA = [
  {
    id: 'CN-PK',
    name: 'Pakistan',
    code: 'PK',
    currency: 'PKR',
    status: 'Live',
    launchedAt: daysAgo(620),
    defaultVatRate: 16,
    regulator: 'Pakistan Tourism Development Corporation',
    notes: 'Home market. All commission defaults inherit from the platform master.',
  },
  {
    id: 'CN-AE',
    name: 'United Arab Emirates',
    code: 'AE',
    currency: 'AED',
    status: 'Live',
    launchedAt: daysAgo(120),
    defaultVatRate: 5,
    regulator: 'Department of Economy and Tourism',
    notes: 'Tourism levy applies per night on stays.',
  },
  {
    id: 'CN-SA',
    name: 'Saudi Arabia',
    code: 'SA',
    currency: 'SAR',
    status: 'Planned',
    launchedAt: null,
    defaultVatRate: 15,
    regulator: 'Saudi Tourism Authority',
    notes: 'Entity registration in progress. Target launch next quarter.',
  },
  {
    id: 'CN-TR',
    name: 'Türkiye',
    code: 'TR',
    currency: 'TRY',
    status: 'Paused',
    launchedAt: daysAgo(300),
    defaultVatRate: 20,
    regulator: 'Ministry of Culture and Tourism',
    notes: 'Paused pending a licensing review — all cities in this country are paused.',
  },
];

// ----------------------------------------------------------------------
// ZONES
// ----------------------------------------------------------------------
// type: operating  — bookings allowed inside this fence
//       service    — driver service area / coverage
//       restricted — blocked area, no pickups or listings
// ----------------------------------------------------------------------

const zone = (id, name, type, polygon, extra = {}) => ({
  id,
  name,
  type,
  polygon,
  status: 'Active',
  driverCoverage: 0,
  notes: '',
  ...extra,
});

// ----------------------------------------------------------------------
// LAUNCH CHECKLIST
// ----------------------------------------------------------------------

export const CHECKLIST_TEMPLATE = [
  { id: 'entity', group: 'Legal', label: 'Local entity registered', owner: 'Legal' },
  { id: 'license', group: 'Legal', label: 'Tourism licence obtained', owner: 'Legal' },
  { id: 'tax', group: 'Legal', label: 'Tax profile configured', owner: 'Finance' },
  { id: 'gateway', group: 'Payments', label: 'Payment gateway enabled', owner: 'Finance' },
  { id: 'payouts', group: 'Payments', label: 'Payout rails tested end to end', owner: 'Finance' },
  { id: 'commission', group: 'Payments', label: 'Commission and fees set', owner: 'Finance' },
  { id: 'listings', group: 'Supply', label: '25+ property listings onboarded', owner: 'Operations' },
  { id: 'drivers', group: 'Supply', label: '15+ drivers verified', owner: 'Operations' },
  { id: 'zones', group: 'Operations', label: 'Operating zones drawn', owner: 'Operations' },
  { id: 'admin', group: 'Operations', label: 'City administrator assigned', owner: 'Operations' },
  { id: 'support', group: 'Operations', label: 'Support coverage scheduled', owner: 'Support' },
  { id: 'marketing', group: 'Launch', label: 'Launch campaign approved', owner: 'Marketing' },
];

// `doneIds` of 'all' completes every item
const checklist = (doneIds, completedDaysAgo = 30) =>
  CHECKLIST_TEMPLATE.map((item) => {
    const done = doneIds === 'all' || doneIds.includes(item.id);
    return { ...item, done, completedAt: done ? daysAgo(completedDaysAgo) : null };
  });

export const getReadiness = (city) => {
  const items = city?.checklist ?? [];
  if (!items.length) return 0;
  return Math.round((items.filter((item) => item.done).length / items.length) * 100);
};

// ----------------------------------------------------------------------
// CITIES
// ----------------------------------------------------------------------
// commission: null on a vertical means "inherit the platform master rate".
// ----------------------------------------------------------------------

export const CITIES_DUMMY_DATA = [
  {
    id: 'CITY-LHE',
    name: 'Lahore',
    countryId: 'CN-PK',
    region: 'Punjab',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 31.5204, lng: 74.3587 },
    launchedAt: daysAgo(600),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 16,
      tourismLevyPct: 1.5,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-LHE-88214',
      invoicePrefix: 'KMB-LHE',
      regulator: 'Punjab Tourism Authority',
      licenseNumber: 'PTA-2024-1182',
      licenseExpiresAt: daysFromNow(210),
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-LHE-1',
        'Central Lahore',
        'operating',
        [
          [18, 20],
          [62, 14],
          [74, 46],
          [56, 74],
          [22, 66],
        ],
        { driverCoverage: 94 }
      ),
      zone(
        'ZN-LHE-2',
        'DHA & Cantt',
        'operating',
        [
          [58, 52],
          [88, 48],
          [90, 80],
          [60, 84],
        ],
        { driverCoverage: 88 }
      ),
      zone(
        'ZN-LHE-3',
        'Airport corridor',
        'service',
        [
          [62, 6],
          [92, 10],
          [88, 34],
          [64, 30],
        ],
        { driverCoverage: 76, notes: 'Airport pickups need a permit tag.' }
      ),
      zone(
        'ZN-LHE-4',
        'Walled City',
        'restricted',
        [
          [24, 8],
          [44, 6],
          [46, 20],
          [26, 22],
        ],
        { notes: 'Vehicle access restricted by the city authority.' }
      ),
    ],
    admins: [
      { adminId: 'ADM-1012', scope: 'City Manager', assignedAt: daysAgo(180) },
      { adminId: 'ADM-1005', scope: 'Support', assignedAt: daysAgo(90) },
    ],
    seasonalRules: [
      { id: 'SR-LHE-1', name: 'Eid al-Fitr peak', zoneId: 'all', appliesTo: 'all', adjustmentPct: 18, startDate: daysFromNow(12), endDate: daysFromNow(19), status: 'Scheduled' },
      {
        id: 'SR-LHE-2',
        name: 'Wedding season surge',
        zoneId: 'ZN-LHE-2',
        appliesTo: 'cars',
        adjustmentPct: 12,
        startDate: daysAgo(10),
        endDate: daysFromNow(20),
        status: 'Active',
      },
    ],
    performance: { gmv: 548200, bookings: 1218, attachRate: 36.4, commission: 65784, activeDrivers: 214, activeListings: 486 },
    previousPerformance: { gmv: 496400, bookings: 1102, activeDrivers: 198, activeListings: 452 },
    previousCoverage: 90,
    checklist: checklist('all', 600),
  },
  {
    id: 'CITY-KHI',
    name: 'Karachi',
    countryId: 'CN-PK',
    region: 'Sindh',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 24.8607, lng: 67.0011 },
    launchedAt: daysAgo(540),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 15,
      tourismLevyPct: 1,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-KHI-40917',
      invoicePrefix: 'KMB-KHI',
      regulator: 'Sindh Revenue Board',
      licenseNumber: 'SRB-2024-3390',
      licenseExpiresAt: daysFromNow(96),
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-KHI-1',
        'Clifton & Saddar',
        'operating',
        [
          [20, 26],
          [58, 18],
          [70, 52],
          [34, 68],
        ],
        { driverCoverage: 91 }
      ),
      zone(
        'ZN-KHI-2',
        'Gulshan corridor',
        'operating',
        [
          [58, 20],
          [86, 30],
          [82, 60],
          [62, 56],
        ],
        { driverCoverage: 74 }
      ),
      zone(
        'ZN-KHI-3',
        'Port area',
        'restricted',
        [
          [14, 66],
          [40, 72],
          [36, 90],
          [12, 86],
        ],
        { notes: 'Port authority permits required — blocked for consumer bookings.' }
      ),
    ],
    admins: [{ adminId: 'ADM-1013', scope: 'City Manager', assignedAt: daysAgo(150) }],
    seasonalRules: [
      { id: 'SR-KHI-1', name: 'Monsoon low season', zoneId: 'all', appliesTo: 'stays', adjustmentPct: -8, startDate: daysAgo(40), endDate: daysFromNow(5), status: 'Active' },
    ],
    performance: { gmv: 462900, bookings: 1029, attachRate: 29.8, commission: 55548, activeDrivers: 186, activeListings: 402 },
    previousPerformance: { gmv: 431800, bookings: 964, activeDrivers: 174, activeListings: 379 },
    previousCoverage: 79,
    checklist: checklist('all', 540),
  },
  {
    id: 'CITY-ISB',
    name: 'Islamabad',
    countryId: 'CN-PK',
    region: 'Capital Territory',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 33.6844, lng: 73.0479 },
    launchedAt: daysAgo(500),
    // Matches the "Stays · Islamabad" city override on the Commission Master
    commission: { stays: 13, cars: null, combo: null, serviceFeePct: 4.5, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 16,
      tourismLevyPct: 2,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-ISB-11002',
      invoicePrefix: 'KMB-ISB',
      regulator: 'Islamabad Capital Territory Administration',
      licenseNumber: 'ICT-2025-0071',
      licenseExpiresAt: daysFromNow(320),
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-ISB-1',
        'Blue Area & F sectors',
        'operating',
        [
          [22, 22],
          [64, 16],
          [72, 48],
          [30, 58],
        ],
        { driverCoverage: 96 }
      ),
      zone(
        'ZN-ISB-2',
        'Margalla foothills',
        'service',
        [
          [26, 6],
          [70, 8],
          [66, 22],
          [24, 20],
        ],
        { driverCoverage: 62, notes: 'Limited coverage after dark.' }
      ),
      zone(
        'ZN-ISB-3',
        'Diplomatic Enclave',
        'restricted',
        [
          [64, 26],
          [86, 30],
          [84, 50],
          [66, 46],
        ],
        { notes: 'No pickups without prior clearance.' }
      ),
    ],
    admins: [{ adminId: 'ADM-1012', scope: 'City Manager', assignedAt: daysAgo(200) }],
    seasonalRules: [
      {
        id: 'SR-ISB-1',
        name: 'Summer hill-station peak',
        zoneId: 'ZN-ISB-2',
        appliesTo: 'stays',
        adjustmentPct: 15,
        startDate: daysFromNow(30),
        endDate: daysFromNow(90),
        status: 'Scheduled',
      },
    ],
    performance: { gmv: 398600, bookings: 886, attachRate: 41.2, commission: 51818, activeDrivers: 158, activeListings: 351 },
    previousPerformance: { gmv: 352100, bookings: 792, activeDrivers: 141, activeListings: 318 },
    previousCoverage: 76,
    checklist: checklist('all', 500),
  },
  {
    id: 'CITY-RWP',
    name: 'Rawalpindi',
    countryId: 'CN-PK',
    region: 'Punjab',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 33.5651, lng: 73.0169 },
    launchedAt: daysAgo(430),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 16,
      tourismLevyPct: 1.5,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-RWP-55418',
      invoicePrefix: 'KMB-RWP',
      regulator: 'Punjab Tourism Authority',
      licenseNumber: 'PTA-2024-1190',
      licenseExpiresAt: daysFromNow(24),
      eInvoicing: false,
    },
    zones: [
      zone(
        'ZN-RWP-1',
        'Saddar & Cantt',
        'operating',
        [
          [24, 24],
          [66, 20],
          [72, 56],
          [30, 62],
        ],
        { driverCoverage: 83 }
      ),
      zone(
        'ZN-RWP-2',
        'Ring Road corridor',
        'service',
        [
          [60, 56],
          [88, 60],
          [84, 84],
          [58, 80],
        ],
        { driverCoverage: 58 }
      ),
    ],
    admins: [{ adminId: 'ADM-1013', scope: 'City Manager', assignedAt: daysAgo(140) }],
    seasonalRules: [],
    performance: { gmv: 164300, bookings: 365, attachRate: 27.5, commission: 18073, activeDrivers: 74, activeListings: 148 },
    previousPerformance: { gmv: 158900, bookings: 352, activeDrivers: 71, activeListings: 142 },
    previousCoverage: 68,
    checklist: checklist('all', 430),
  },
  {
    id: 'CITY-FSD',
    name: 'Faisalabad',
    countryId: 'CN-PK',
    region: 'Punjab',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 31.4504, lng: 73.135 },
    launchedAt: daysAgo(300),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 16,
      tourismLevyPct: 1,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-FSD-77310',
      invoicePrefix: 'KMB-FSD',
      regulator: 'Punjab Tourism Authority',
      licenseNumber: 'PTA-2025-0210',
      licenseExpiresAt: daysFromNow(150),
      eInvoicing: false,
    },
    zones: [
      zone(
        'ZN-FSD-1',
        'Clock Tower ring',
        'operating',
        [
          [28, 28],
          [68, 24],
          [72, 60],
          [32, 64],
        ],
        { driverCoverage: 71 }
      ),
      zone(
        'ZN-FSD-2',
        'Industrial estate',
        'restricted',
        [
          [64, 62],
          [88, 66],
          [86, 86],
          [62, 82],
        ],
        { notes: 'Heavy-goods zone — consumer pickups blocked.' }
      ),
    ],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 128700, bookings: 286, attachRate: 22.1, commission: 14157, activeDrivers: 52, activeListings: 118 },
    previousPerformance: { gmv: 109400, bookings: 244, activeDrivers: 44, activeListings: 101 },
    previousCoverage: 66,
    checklist: checklist('all', 300),
  },
  {
    id: 'CITY-MUX',
    name: 'Multan',
    countryId: 'CN-PK',
    region: 'Punjab',
    status: 'Live',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 30.1575, lng: 71.5249 },
    launchedAt: daysAgo(210),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 16,
      tourismLevyPct: 1,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-MUX-30117',
      invoicePrefix: 'KMB-MUX',
      regulator: 'Punjab Tourism Authority',
      licenseNumber: 'PTA-2025-0388',
      licenseExpiresAt: daysFromNow(180),
      eInvoicing: false,
    },
    zones: [
      zone(
        'ZN-MUX-1',
        'Cantt & Bosan Road',
        'operating',
        [
          [26, 26],
          [70, 22],
          [74, 62],
          [30, 66],
        ],
        { driverCoverage: 64 }
      ),
    ],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 86400, bookings: 192, attachRate: 18.6, commission: 9504, activeDrivers: 38, activeListings: 84 },
    previousPerformance: { gmv: 71200, bookings: 158, activeDrivers: 31, activeListings: 68 },
    previousCoverage: 58,
    checklist: checklist('all', 210),
  },
  {
    id: 'CITY-PEW',
    name: 'Peshawar',
    countryId: 'CN-PK',
    region: 'Khyber Pakhtunkhwa',
    status: 'Live',
    timezone: 'Asia/Karachi',
    // Went live yesterday — matches the platform events feed on the dashboard
    coordinates: { lat: 34.0151, lng: 71.5249 },
    launchedAt: daysAgo(1),
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 15,
      tourismLevyPct: 1,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-PEW-66021',
      invoicePrefix: 'KMB-PEW',
      regulator: 'KP Culture and Tourism Authority',
      licenseNumber: 'KPCTA-2026-0044',
      licenseExpiresAt: daysFromNow(364),
      eInvoicing: false,
    },
    zones: [
      zone(
        'ZN-PEW-1',
        'University Town',
        'operating',
        [
          [26, 28],
          [66, 24],
          [70, 58],
          [30, 62],
        ],
        { driverCoverage: 52 }
      ),
      zone(
        'ZN-PEW-2',
        'Ring Road',
        'service',
        [
          [60, 54],
          [86, 58],
          [82, 82],
          [58, 78],
        ],
        { driverCoverage: 34, notes: 'Coverage still ramping after launch.' }
      ),
    ],
    admins: [{ adminId: 'ADM-1012', scope: 'City Manager', assignedAt: daysAgo(1) }],
    seasonalRules: [],
    performance: { gmv: 18900, bookings: 42, attachRate: 12.4, commission: 2079, activeDrivers: 21, activeListings: 38 },
    previousPerformance: { gmv: 0, bookings: 0, activeDrivers: 0, activeListings: 0 },
    previousCoverage: 0,
    checklist: checklist('all', 2),
  },
  {
    id: 'CITY-UET',
    name: 'Quetta',
    countryId: 'CN-PK',
    region: 'Balochistan',
    status: 'Paused',
    timezone: 'Asia/Karachi',
    coordinates: { lat: 30.1798, lng: 66.975 },
    launchedAt: daysAgo(160),
    pausedAt: daysAgo(21),
    pauseReason: 'Paused for a security and insurance review.',
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 15,
      tourismLevyPct: 0,
      withholdingTaxPct: 4,
      taxRegistrationId: 'PK-UET-90114',
      invoicePrefix: 'KMB-UET',
      regulator: 'Balochistan Tourism Department',
      licenseNumber: 'BTD-2025-0012',
      licenseExpiresAt: daysFromNow(60),
      eInvoicing: false,
    },
    zones: [
      zone(
        'ZN-UET-1',
        'Quetta central',
        'operating',
        [
          [28, 30],
          [68, 26],
          [70, 60],
          [32, 64],
        ],
        { driverCoverage: 41, status: 'Paused' }
      ),
    ],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 0, bookings: 0, attachRate: 0, commission: 0, activeDrivers: 0, activeListings: 26 },
    previousPerformance: { gmv: 24600, bookings: 58, activeDrivers: 12, activeListings: 31 },
    previousCoverage: 44,
    checklist: checklist('all', 160),
  },
  {
    id: 'CITY-DXB',
    name: 'Dubai',
    countryId: 'CN-AE',
    region: 'Dubai',
    status: 'Live',
    timezone: 'Asia/Dubai',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    launchedAt: daysAgo(110),
    commission: { stays: 14, cars: 16, combo: null, serviceFeePct: 5, bookingFee: 3, cancellationFeePct: 12 },
    tax: {
      vatRate: 5,
      tourismLevyPct: 3.5,
      withholdingTaxPct: 0,
      taxRegistrationId: 'AE-DXB-100488213',
      invoicePrefix: 'KMB-DXB',
      regulator: 'Department of Economy and Tourism',
      licenseNumber: 'DET-2025-77120',
      licenseExpiresAt: daysFromNow(275),
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-DXB-1',
        'Downtown & Marina',
        'operating',
        [
          [20, 24],
          [60, 16],
          [72, 44],
          [58, 70],
          [24, 62],
        ],
        { driverCoverage: 97 }
      ),
      zone(
        'ZN-DXB-2',
        'Deira & Creek',
        'operating',
        [
          [58, 18],
          [86, 24],
          [84, 52],
          [62, 48],
        ],
        { driverCoverage: 89 }
      ),
      zone(
        'ZN-DXB-3',
        'Airport transfer belt',
        'service',
        [
          [62, 50],
          [90, 54],
          [88, 78],
          [64, 74],
        ],
        { driverCoverage: 93 }
      ),
      zone(
        'ZN-DXB-4',
        'Free-zone yards',
        'restricted',
        [
          [14, 68],
          [38, 72],
          [36, 90],
          [12, 86],
        ],
        { notes: 'Commercial-only area, closed to consumer bookings.' }
      ),
    ],
    admins: [{ adminId: 'ADM-1013', scope: 'City Manager', assignedAt: daysAgo(100) }],
    seasonalRules: [
      { id: 'SR-DXB-1', name: 'Shopping Festival peak', zoneId: 'ZN-DXB-1', appliesTo: 'all', adjustmentPct: 22, startDate: daysAgo(60), endDate: daysAgo(30), status: 'Expired' },
      {
        id: 'SR-DXB-2',
        name: 'Summer low season',
        zoneId: 'all',
        appliesTo: 'stays',
        adjustmentPct: -12,
        startDate: daysFromNow(45),
        endDate: daysFromNow(120),
        status: 'Scheduled',
      },
    ],
    performance: { gmv: 34500, bookings: 58, attachRate: 44.8, commission: 4485, activeDrivers: 46, activeListings: 92 },
    previousPerformance: { gmv: 26800, bookings: 44, activeDrivers: 38, activeListings: 74 },
    previousCoverage: 93,
    checklist: checklist('all', 110),
  },
  {
    id: 'CITY-AUH',
    name: 'Abu Dhabi',
    countryId: 'CN-AE',
    region: 'Abu Dhabi',
    status: 'Planned',
    timezone: 'Asia/Dubai',
    coordinates: { lat: 24.4539, lng: 54.3773 },
    launchedAt: null,
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 5, bookingFee: 3, cancellationFeePct: 12 },
    tax: {
      vatRate: 5,
      tourismLevyPct: 4,
      withholdingTaxPct: 0,
      taxRegistrationId: '',
      invoicePrefix: 'KMB-AUH',
      regulator: 'Department of Culture and Tourism',
      licenseNumber: '',
      licenseExpiresAt: null,
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-AUH-1',
        'Corniche',
        'operating',
        [
          [24, 26],
          [66, 22],
          [70, 58],
          [28, 62],
        ],
        { driverCoverage: 0, status: 'Paused' }
      ),
    ],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 0, bookings: 0, attachRate: 0, commission: 0, activeDrivers: 0, activeListings: 14 },
    previousPerformance: { gmv: 0, bookings: 0, activeDrivers: 0, activeListings: 6 },
    previousCoverage: 0,
    checklist: checklist(['entity', 'license', 'tax', 'gateway', 'zones'], 20),
  },
  {
    id: 'CITY-RUH',
    name: 'Riyadh',
    countryId: 'CN-SA',
    region: 'Riyadh Province',
    status: 'Planned',
    timezone: 'Asia/Riyadh',
    coordinates: { lat: 24.7136, lng: 46.6753 },
    launchedAt: null,
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 5, bookingFee: 3, cancellationFeePct: 12 },
    tax: {
      vatRate: 15,
      tourismLevyPct: 2.5,
      withholdingTaxPct: 5,
      taxRegistrationId: '',
      invoicePrefix: 'KMB-RUH',
      regulator: 'Saudi Tourism Authority',
      licenseNumber: '',
      licenseExpiresAt: null,
      eInvoicing: true,
    },
    zones: [],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 0, bookings: 0, attachRate: 0, commission: 0, activeDrivers: 0, activeListings: 0 },
    previousPerformance: { gmv: 0, bookings: 0, activeDrivers: 0, activeListings: 0 },
    previousCoverage: 0,
    checklist: checklist(['entity'], 8),
  },
  {
    id: 'CITY-IST',
    name: 'Istanbul',
    countryId: 'CN-TR',
    region: 'Marmara',
    status: 'Paused',
    timezone: 'Europe/Istanbul',
    coordinates: { lat: 41.0082, lng: 28.9784 },
    launchedAt: daysAgo(280),
    pausedAt: daysAgo(45),
    pauseReason: 'Country-level licensing review — paused with Türkiye.',
    commission: { stays: null, cars: null, combo: null, serviceFeePct: 4.5, bookingFee: 2, cancellationFeePct: 10 },
    tax: {
      vatRate: 20,
      tourismLevyPct: 2,
      withholdingTaxPct: 0,
      taxRegistrationId: 'TR-IST-4471209',
      invoicePrefix: 'KMB-IST',
      regulator: 'Ministry of Culture and Tourism',
      licenseNumber: 'MCT-2025-8890',
      licenseExpiresAt: daysFromNow(40),
      eInvoicing: true,
    },
    zones: [
      zone(
        'ZN-IST-1',
        'Beyoğlu & Şişli',
        'operating',
        [
          [22, 24],
          [62, 18],
          [70, 50],
          [30, 60],
        ],
        { driverCoverage: 0, status: 'Paused' }
      ),
      zone(
        'ZN-IST-2',
        'Historic peninsula',
        'restricted',
        [
          [24, 62],
          [52, 66],
          [50, 86],
          [22, 82],
        ],
        { notes: 'Vehicle access restricted by the municipality.' }
      ),
    ],
    admins: [],
    seasonalRules: [],
    performance: { gmv: 0, bookings: 0, attachRate: 0, commission: 0, activeDrivers: 0, activeListings: 64 },
    previousPerformance: { gmv: 0, bookings: 0, activeDrivers: 0, activeListings: 64 },
    previousCoverage: 0,
    checklist: checklist('all', 280),
  },
];

// ----------------------------------------------------------------------
// PREVIOUS PERIOD
// ----------------------------------------------------------------------
// The same counters 30 days ago, so the KPI cards can show a real change
// instead of a hardcoded percentage. Consistent with the timeline above:
// Peshawar launched yesterday, so live cities went 7 -> 8 and the cities
// still in launch went 3 -> 2.
// ----------------------------------------------------------------------

export const CITIES_PREVIOUS_PERIOD = {
  liveCities: 7,
  liveCountries: 2,
  zones: 23,
  planned: 3,
  operatingZones: 13,
  serviceAreas: 5,
  restrictedAreas: 6,
  avgCoverage: 71,
};

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------
// Same pattern as Admins & Roles: the list page, detail page and
// dashboard all read and write here, so edits stay in step during a
// session. Swap these for the cities API when it exists.
// ----------------------------------------------------------------------

let citiesStore = CITIES_DUMMY_DATA;
let countriesStore = COUNTRIES_DUMMY_DATA;

export const getCities = () => citiesStore;

export const saveCities = (next) => {
  citiesStore = next;
};

export const getCityById = (id) => citiesStore.find((city) => city.id === id);

export const updateCity = (id, patch) => {
  citiesStore = citiesStore.map((city) => (city.id === id ? { ...city, ...patch } : city));
  return getCityById(id);
};

export const getCountries = () => countriesStore;

export const saveCountries = (next) => {
  countriesStore = next;
};

export const getCountryById = (id) => countriesStore.find((country) => country.id === id);

// ----------------------------------------------------------------------
// STATUS TREND
// ----------------------------------------------------------------------
// How many cities held each status at the end of the last N months,
// derived from every city's own launch and pause dates rather than a
// separate hand-written series — so the chart can never drift from the
// cities table.
// ----------------------------------------------------------------------

const statusAt = (city, at) => {
  const launched = city.launchedAt ? new Date(city.launchedAt) : null;
  if (!launched || launched > at) return 'Planned';

  const paused = city.pausedAt ? new Date(city.pausedAt) : null;
  if (paused && paused <= at) return 'Paused';

  return 'Live';
};

export function getCityStatusTrend(months = 6) {
  const now = new Date();
  const categories = [];
  const counts = { Live: [], Paused: [], Planned: [] };

  for (let index = months - 1; index >= 0; index -= 1) {
    // earlier months are measured at month end, the current one as of today
    const at = index === 0 ? now : new Date(now.getFullYear(), now.getMonth() - index + 1, 0, 23, 59, 59);

    categories.push(at.toLocaleString('en-US', { month: 'short' }));

    const snapshot = { Live: 0, Paused: 0, Planned: 0 };
    getCities().forEach((city) => {
      snapshot[statusAt(city, at)] += 1;
    });

    Object.keys(counts).forEach((status) => counts[status].push(snapshot[status]));
  }

  return {
    categories,
    series: [
      { name: 'Live', data: counts.Live },
      { name: 'Paused', data: counts.Paused },
      { name: 'Planned', data: counts.Planned },
    ],
  };
}
