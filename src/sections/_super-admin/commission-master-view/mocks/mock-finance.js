// ----------------------------------------------------------------------
// Finance mock data — revenue, escrow, commission, fees, payouts,
// refunds, disputes, gateways, reconciliation and withholdings.
//
// Figures tie back to the rest of the panel on purpose: the current month
// matches the dashboard's $1,842,500 Platform GMV, commission matches the
// sum of city commissions in Cities & Zones, and payout batch PB-0913 and
// refund REF-20931 are the same items sitting in the Admins & Roles
// maker–checker queue.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;
const daysAgo = (days) => new Date(Date.now() - days * DAY).toISOString();
const daysFromNow = (days) => new Date(Date.now() + days * DAY).toISOString();

const monthLabels = (count) => {
  const now = new Date();

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (count - 1 - index), 1);
    return date.toLocaleString('en-US', { month: 'short' });
  });
};

const forwardMonthLabels = (count) => {
  const now = new Date();

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() + index + 1, 1);
    return date.toLocaleString('en-US', { month: 'short' });
  });
};

// ----------------------------------------------------------------------
// REVENUE & GMV
// ----------------------------------------------------------------------

const GMV_SERIES = [980000, 1035000, 1092000, 1140000, 1218000, 1295000, 1340000, 1425000, 1510000, 1615000, 1728000, 1842500];

const buildMonth = (label, gmv, overrides = {}) => ({
  month: label,
  gmv,
  commission: Math.round(gmv * 0.1202),
  serviceFees: Math.round(gmv * 0.04),
  bookingFees: Math.round((gmv / 452) * 2),
  refunds: Math.round(gmv * 0.012),
  chargebacks: Math.round(gmv * 0.003),
  gatewayCost: Math.round(gmv * 0.025),
  ...overrides,
});

export const MONTHLY_REVENUE = GMV_SERIES.map((gmv, index) =>
  buildMonth(
    monthLabels(GMV_SERIES.length)[index],
    gmv,
    // the closing month is pinned to the figures the rest of the panel shows
    index === GMV_SERIES.length - 1 ? { commission: 221448, bookingFees: 8152 } : {}
  )
);

// Projection for the next two quarters, with a confidence band
export const REVENUE_FORECAST = {
  categories: forwardMonthLabels(6),
  gmv: [1935000, 2032000, 2134000, 2241000, 2353000, 2471000],
  low: [1858000, 1930000, 1985000, 2039000, 2094000, 2150000],
  high: [2012000, 2134000, 2283000, 2443000, 2612000, 2792000],
  assumption: 'Assumes 5.2% month-on-month GMV growth, commission steady at 12.0% and no new city launches.',
};

// ----------------------------------------------------------------------
// ESCROW LEDGER
// ----------------------------------------------------------------------

const ledger = (id, daysBack, city, category, type, bookingRef, gross, commission, status, gateway) => ({
  id,
  date: daysAgo(daysBack),
  city,
  category,
  type,
  bookingRef,
  gross,
  commission,
  netToOwner: Math.round(gross - commission),
  status,
  gateway,
});

export const ESCROW_LEDGER = [
  ledger('ESC-40219', 0, 'Lahore', 'Stays', 'Hold', 'BK-20918', 1840, 221, 'In escrow', 'Stripe'),
  ledger('ESC-40218', 0, 'Dubai', 'Combo', 'Hold', 'BK-20917', 3260, 326, 'In escrow', 'Telr'),
  ledger('ESC-40217', 1, 'Karachi', 'Cars', 'Release', 'BK-20894', 940, 141, 'Released', 'HBL Pay'),
  ledger('ESC-40216', 1, 'Islamabad', 'Stays', 'Release', 'BK-20881', 2150, 280, 'Released', 'Stripe'),
  ledger('ESC-40215', 2, 'Lahore', 'Stays', 'Refund', 'BK-20841', -1240, -149, 'Refunded', 'Stripe'),
  ledger('ESC-40214', 2, 'Rawalpindi', 'Cars', 'Release', 'BK-20822', 620, 93, 'Released', 'HBL Pay'),
  ledger('ESC-40213', 3, 'Karachi', 'Stays', 'Hold', 'BK-20810', 1490, 179, 'In escrow', 'Stripe'),
  ledger('ESC-40212', 4, 'Dubai', 'Stays', 'Release', 'BK-20790', 4180, 585, 'Released', 'Telr'),
  ledger('ESC-40211', 5, 'Karachi', 'Cars', 'Chargeback', 'BK-20775', -640, -96, 'Disputed', 'HBL Pay'),
  ledger('ESC-40210', 6, 'Faisalabad', 'Stays', 'Release', 'BK-20744', 780, 94, 'Released', 'HBL Pay'),
  ledger('ESC-40209', 7, 'Lahore', 'Combo', 'Release', 'BK-20712', 2980, 298, 'Released', 'Stripe'),
  ledger('ESC-40208', 8, 'Multan', 'Stays', 'Release', 'BK-20688', 540, 65, 'Released', 'HBL Pay'),
  ledger('ESC-40207', 9, 'Islamabad', 'Cars', 'Hold', 'BK-20661', 1120, 168, 'In escrow', 'Stripe'),
  ledger('ESC-40206', 11, 'Peshawar', 'Stays', 'Release', 'BK-20620', 410, 45, 'Released', 'HBL Pay'),
  ledger('ESC-40205', 12, 'Dubai', 'Cars', 'Release', 'BK-20588', 1760, 282, 'Released', 'Telr'),
  ledger('ESC-40204', 14, 'Lahore', 'Stays', 'Release', 'BK-20551', 1320, 158, 'Released', 'Stripe'),
];

// ----------------------------------------------------------------------
// COMMISSION RULES
// ----------------------------------------------------------------------

export const COMMISSION_RULES = [
  {
    id: 'CR-001',
    scopeType: 'global',
    targetId: 'all',
    targetLabel: 'All bookings',
    commissionType: 'percentage',
    value: 12,
    minFee: 2,
    enabled: true,
    effectiveFrom: daysAgo(620),
    // superseded by CR-007, the approved Q4 rate
    effectiveTo: daysFromNow(14),
    note: 'Platform baseline. Every booking falls back to this.',
    createdBy: 'Sarah Whitfield',
  },
  {
    id: 'CR-002',
    scopeType: 'category',
    targetId: 'cars',
    targetLabel: 'Cars',
    commissionType: 'percentage',
    value: 15,
    minFee: 3,
    enabled: true,
    effectiveFrom: daysAgo(120),
    effectiveTo: null,
    note: 'Higher take rate covers driver vetting and insurance.',
    createdBy: 'Omar Siddiqui',
  },
  {
    id: 'CR-003',
    scopeType: 'category',
    targetId: 'combo',
    targetLabel: 'Combo',
    commissionType: 'percentage',
    value: 10,
    minFee: 8,
    enabled: true,
    effectiveFrom: daysAgo(300),
    effectiveTo: null,
    note: 'Discounted to push stay + car bundles.',
    createdBy: 'Sarah Whitfield',
  },
  {
    id: 'CR-004',
    scopeType: 'city',
    targetId: 'CITY-ISB',
    targetLabel: 'Islamabad',
    commissionType: 'percentage',
    value: 13,
    minFee: 2,
    enabled: true,
    effectiveFrom: daysAgo(500),
    effectiveTo: null,
    note: 'Capital-territory override agreed at launch.',
    createdBy: 'Sarah Whitfield',
  },
  {
    id: 'CR-005',
    scopeType: 'city',
    targetId: 'CITY-DXB',
    targetLabel: 'Dubai',
    commissionType: 'percentage',
    value: 14,
    minFee: 3,
    enabled: true,
    effectiveFrom: daysAgo(110),
    effectiveTo: null,
    note: 'Covers the higher cost of operating in the UAE.',
    createdBy: 'Omar Siddiqui',
  },
  {
    id: 'CR-006',
    scopeType: 'owner',
    targetId: 'OW-2210',
    targetLabel: 'Skyline Residences (OW-2210)',
    commissionType: 'percentage',
    value: 10.5,
    minFee: 2,
    enabled: true,
    effectiveFrom: daysAgo(60),
    effectiveTo: null,
    note: 'Negotiated rate — 40+ listings across three cities.',
    createdBy: 'Omar Siddiqui',
  },
  {
    id: 'CR-007',
    scopeType: 'global',
    targetId: 'all',
    targetLabel: 'All bookings',
    commissionType: 'percentage',
    value: 12.5,
    minFee: 2,
    enabled: true,
    // takes over from CR-001 in two weeks
    effectiveFrom: daysFromNow(14),
    effectiveTo: null,
    note: 'Approved Q4 rate rise. Replaces the 12% baseline.',
    createdBy: 'Sarah Whitfield',
  },
  {
    id: 'CR-008',
    scopeType: 'category',
    targetId: 'cars',
    targetLabel: 'Cars',
    commissionType: 'percentage',
    value: 14,
    minFee: 3,
    enabled: true,
    effectiveFrom: daysAgo(400),
    effectiveTo: daysAgo(120),
    note: 'Superseded by the 15% cars rate.',
    createdBy: 'Sarah Whitfield',
  },
];

// ----------------------------------------------------------------------
// COMMISSION CHANGE HISTORY
// ----------------------------------------------------------------------

export const COMMISSION_HISTORY = [
  {
    id: 'CH-018',
    ruleId: 'CR-007',
    scopeLabel: 'Global · All bookings',
    field: 'Rate',
    from: '12%',
    to: '12.5%',
    effectiveFrom: daysFromNow(14),
    changedBy: 'Sarah Whitfield',
    changedAt: daysAgo(3),
    note: 'Q4 pricing review, approved by the board.',
  },
  {
    id: 'CH-017',
    ruleId: 'CR-002',
    scopeLabel: 'Category · Cars',
    field: 'Rate',
    from: '14%',
    to: '15%',
    effectiveFrom: daysAgo(120),
    changedBy: 'Omar Siddiqui',
    changedAt: daysAgo(122),
    note: 'Covers rising insurance costs.',
  },
  {
    id: 'CH-016',
    ruleId: 'CR-006',
    scopeLabel: 'Owner · Skyline Residences',
    field: 'Rate',
    from: '12%',
    to: '10.5%',
    effectiveFrom: daysAgo(60),
    changedBy: 'Omar Siddiqui',
    changedAt: daysAgo(62),
    note: 'Retention deal — 40+ listings.',
  },
  {
    id: 'CH-015',
    ruleId: 'CR-005',
    scopeLabel: 'City · Dubai',
    field: 'Rate',
    from: '12%',
    to: '14%',
    effectiveFrom: daysAgo(110),
    changedBy: 'Omar Siddiqui',
    changedAt: daysAgo(112),
    note: 'Set at UAE launch.',
  },
  {
    id: 'CH-014',
    ruleId: 'CR-002',
    scopeLabel: 'Category · Cars',
    field: 'Minimum fee',
    from: '$2',
    to: '$3',
    effectiveFrom: daysAgo(120),
    changedBy: 'Omar Siddiqui',
    changedAt: daysAgo(122),
    note: '',
  },
  {
    id: 'CH-013',
    ruleId: 'CR-003',
    scopeLabel: 'Category · Combo',
    field: 'Rate',
    from: '12%',
    to: '10%',
    effectiveFrom: daysAgo(300),
    changedBy: 'Sarah Whitfield',
    changedAt: daysAgo(303),
    note: 'Bundle incentive.',
  },
  {
    id: 'CH-012',
    ruleId: 'CR-004',
    scopeLabel: 'City · Islamabad',
    field: 'Rate',
    from: '12%',
    to: '13%',
    effectiveFrom: daysAgo(500),
    changedBy: 'Sarah Whitfield',
    changedAt: daysAgo(502),
    note: 'Capital-territory override.',
  },
];

// ----------------------------------------------------------------------
// FEES & TAX
// ----------------------------------------------------------------------

export const FEE_CONFIG = {
  serviceFeePct: 4,
  serviceFeeCap: 60,
  bookingFee: 2,
  cancellationFeePct: 10,
  paymentProcessingPct: 2.5,
  paymentProcessingFlat: 0.3,
  taxes: [
    { id: 'TAX-PK-VAT', name: 'Pakistan VAT', country: 'PK', rate: 16, appliesTo: 'commission', registrationId: 'PK-88214', enabled: true },
    { id: 'TAX-AE-VAT', name: 'UAE VAT', country: 'AE', rate: 5, appliesTo: 'commission', registrationId: 'AE-100488213', enabled: true },
    { id: 'TAX-AE-TOURISM', name: 'UAE tourism levy', country: 'AE', rate: 3.5, appliesTo: 'booking', registrationId: 'DET-77120', enabled: true },
    { id: 'TAX-PK-WHT', name: 'Pakistan withholding', country: 'PK', rate: 4, appliesTo: 'service_fee', registrationId: 'PK-88214', enabled: true },
    { id: 'TAX-TR-VAT', name: 'Türkiye VAT', country: 'TR', rate: 20, appliesTo: 'commission', registrationId: 'TR-4471209', enabled: false },
  ],
};

// ----------------------------------------------------------------------
// PAYOUT AUTHORITY
// ----------------------------------------------------------------------
// Thresholds are per platform role — anything above `singlePayout` needs a
// second administrator, which is the same maker–checker rule the Admins
// module enforces.
// ----------------------------------------------------------------------

export const PAYOUT_THRESHOLDS = [
  { id: 'PT-1', roleId: 'ROLE-SUPER', roleName: 'Super Admin', singlePayout: 250000, dailyTotal: 1000000, requiresSecondApproval: false },
  { id: 'PT-2', roleId: 'ROLE-FIN-MGR', roleName: 'Finance Manager', singlePayout: 50000, dailyTotal: 250000, requiresSecondApproval: true },
  { id: 'PT-3', roleId: 'ROLE-FIN-ANL', roleName: 'Finance Analyst', singlePayout: 0, dailyTotal: 0, requiresSecondApproval: true },
  { id: 'PT-4', roleId: 'ROLE-OPS', roleName: 'Operations Manager', singlePayout: 0, dailyTotal: 0, requiresSecondApproval: true },
];

export const PAYOUT_BATCHES = [
  {
    id: 'PB-0913',
    scheduledFor: daysFromNow(1),
    city: 'All cities',
    ownerCount: 186,
    amount: 48200,
    status: 'Awaiting approval',
    gateway: 'HBL Pay',
    createdBy: 'Daniyal Qureshi',
    note: 'Weekly owner settlement — above the maker’s payout authority.',
  },
  { id: 'PB-0914', scheduledFor: daysFromNow(3), city: 'Dubai', ownerCount: 24, amount: 18600, status: 'Scheduled', gateway: 'Telr', createdBy: 'Faisal Mirza', note: '' },
  { id: 'PB-0915', scheduledFor: daysFromNow(6), city: 'Lahore', ownerCount: 92, amount: 26400, status: 'Draft', gateway: 'HBL Pay', createdBy: 'Faisal Mirza', note: '' },
  {
    id: 'PB-0912',
    scheduledFor: daysAgo(6),
    city: 'All cities',
    ownerCount: 174,
    amount: 52400,
    status: 'Released',
    gateway: 'HBL Pay',
    createdBy: 'Omar Siddiqui',
    releasedAt: daysAgo(6),
    releasedBy: 'Sarah Whitfield',
    note: '',
  },
  {
    id: 'PB-0911',
    scheduledFor: daysAgo(13),
    city: 'All cities',
    ownerCount: 168,
    amount: 49800,
    status: 'Released',
    gateway: 'HBL Pay',
    createdBy: 'Omar Siddiqui',
    releasedAt: daysAgo(13),
    releasedBy: 'Sarah Whitfield',
    note: '',
  },
  {
    id: 'PB-0910',
    scheduledFor: daysAgo(20),
    city: 'Karachi',
    ownerCount: 61,
    amount: 15200,
    status: 'Failed',
    gateway: 'HBL Pay',
    createdBy: 'Faisal Mirza',
    note: 'Gateway rejected 3 accounts — IBAN mismatch.',
  },
];

export const PAYOUT_SCHEDULES = [
  { id: 'PS-1', name: 'Weekly — Pakistan', cadence: 'weekly', day: 'Friday', cutoff: '18:00 PKT', cities: 'All Pakistan cities', autoRelease: false, nextRun: daysFromNow(1) },
  { id: 'PS-2', name: 'Every two weeks — UAE', cadence: 'biweekly', day: 'Monday', cutoff: '17:00 GST', cities: 'Dubai', autoRelease: false, nextRun: daysFromNow(3) },
  { id: 'PS-3', name: 'Monthly — long-stay hosts', cadence: 'monthly', day: '1st', cutoff: '12:00 PKT', cities: 'All cities', autoRelease: true, nextRun: daysFromNow(12) },
];

// ----------------------------------------------------------------------
// REFUNDS & GOODWILL CREDITS
// ----------------------------------------------------------------------
// `requesterLimit` is the admin's own refund authority — anything above it
// lands here for a super admin to decide.
// ----------------------------------------------------------------------

export const REFUND_REQUESTS = [
  {
    id: 'REF-20931',
    type: 'Refund',
    bookingRef: 'BK-20841',
    customer: 'Ayesha Siddiqui',
    city: 'Lahore',
    amount: 1240,
    requestedBy: 'Hina Baig',
    requesterLimit: 500,
    reason: 'Host cancelled two hours before check-in.',
    status: 'Pending',
    requestedAt: daysAgo(0),
  },
  {
    id: 'REF-20944',
    type: 'Refund',
    bookingRef: 'BK-20790',
    customer: 'Imran Yousaf',
    city: 'Karachi',
    amount: 89,
    requestedBy: 'Usman Tariq',
    requesterLimit: 0,
    reason: 'Vehicle arrived 40 minutes late.',
    status: 'Pending',
    requestedAt: daysAgo(1),
  },
  {
    id: 'GW-3021',
    type: 'Goodwill',
    bookingRef: 'BK-20712',
    customer: 'Sana Riaz',
    city: 'Lahore',
    amount: 250,
    requestedBy: 'Priya Chandra',
    requesterLimit: 1500,
    reason: 'Repeat guest, air-conditioning failed overnight.',
    status: 'Approved',
    requestedAt: daysAgo(3),
    decidedBy: 'Priya Chandra',
    decidedAt: daysAgo(3),
  },
  {
    id: 'REF-20902',
    type: 'Refund',
    bookingRef: 'BK-20620',
    customer: 'Bilal Khan',
    city: 'Peshawar',
    amount: 3200,
    requestedBy: 'Omar Siddiqui',
    requesterLimit: 10000,
    reason: 'Duplicate charge on a combo booking.',
    status: 'Approved',
    requestedAt: daysAgo(5),
    decidedBy: 'Omar Siddiqui',
    decidedAt: daysAgo(5),
  },
  {
    id: 'GW-3018',
    type: 'Goodwill',
    bookingRef: 'BK-20551',
    customer: 'Hassan Ali',
    city: 'Lahore',
    amount: 4000,
    requestedBy: 'Zara Hussain',
    requesterLimit: 0,
    reason: 'Requested as compensation for a cancelled tour.',
    status: 'Rejected',
    requestedAt: daysAgo(8),
    decidedBy: 'Sarah Whitfield',
    decidedAt: daysAgo(7),
    decisionNote: 'Outside the goodwill policy — offer a partial credit instead.',
  },
];

// ----------------------------------------------------------------------
// CHARGEBACKS & DISPUTES
// ----------------------------------------------------------------------

export const DISPUTES = [
  {
    id: 'DSP-8841',
    bookingRef: 'BK-20775',
    gateway: 'HBL Pay',
    city: 'Karachi',
    amount: 640,
    reasonCode: '13.1 Services not provided',
    status: 'Open',
    liability: 'Platform',
    openedAt: daysAgo(2),
    dueBy: daysFromNow(5),
  },
  {
    id: 'DSP-8839',
    bookingRef: 'BK-20688',
    gateway: 'Stripe',
    city: 'Multan',
    amount: 540,
    reasonCode: '10.4 Other fraud — card absent',
    status: 'Evidence submitted',
    liability: 'Platform',
    openedAt: daysAgo(6),
    dueBy: daysFromNow(2),
  },
  {
    id: 'DSP-8836',
    bookingRef: 'BK-20588',
    gateway: 'Telr',
    city: 'Dubai',
    amount: 1760,
    reasonCode: '12.6 Duplicate processing',
    status: 'Won',
    liability: 'Gateway',
    openedAt: daysAgo(18),
    dueBy: daysAgo(4),
    resolvedAt: daysAgo(4),
  },
  {
    id: 'DSP-8832',
    bookingRef: 'BK-20510',
    gateway: 'Stripe',
    city: 'Lahore',
    amount: 980,
    reasonCode: '13.3 Not as described',
    status: 'Lost',
    liability: 'Owner',
    openedAt: daysAgo(30),
    dueBy: daysAgo(16),
    resolvedAt: daysAgo(15),
  },
  {
    id: 'DSP-8829',
    bookingRef: 'BK-20488',
    gateway: 'HBL Pay',
    city: 'Rawalpindi',
    amount: 420,
    reasonCode: '13.2 Cancelled recurring',
    status: 'Won',
    liability: 'Customer',
    openedAt: daysAgo(41),
    dueBy: daysAgo(27),
    resolvedAt: daysAgo(28),
  },
  {
    id: 'DSP-8824',
    bookingRef: 'BK-20401',
    gateway: 'Stripe',
    city: 'Islamabad',
    amount: 2150,
    reasonCode: '10.4 Other fraud — card absent',
    status: 'Lost',
    liability: 'Platform',
    openedAt: daysAgo(55),
    dueBy: daysAgo(41),
    resolvedAt: daysAgo(40),
  },
];

// ----------------------------------------------------------------------
// GATEWAYS
// ----------------------------------------------------------------------

export const GATEWAYS = [
  {
    id: 'GW-STRIPE',
    name: 'Stripe',
    type: 'Cards',
    status: 'Live',
    countries: 'PK, AE, TR',
    feePct: 2.9,
    feeFlat: 0.3,
    apiKeyLast4: 'a41f',
    keyRotatedAt: daysAgo(112),
    rotationDays: 90,
    webhookUrl: 'https://api.newinsaf.pk/hooks/stripe',
    settlementDays: 2,
    healthy: true,
  },
  {
    id: 'GW-HBL',
    name: 'HBL Pay',
    type: 'Bank transfer',
    status: 'Live',
    countries: 'PK',
    feePct: 1.4,
    feeFlat: 0.15,
    apiKeyLast4: '7c2b',
    keyRotatedAt: daysAgo(38),
    rotationDays: 90,
    webhookUrl: 'https://api.newinsaf.pk/hooks/hblpay',
    settlementDays: 1,
    healthy: true,
  },
  {
    id: 'GW-TELR',
    name: 'Telr',
    type: 'Cards',
    status: 'Live',
    countries: 'AE',
    feePct: 2.6,
    feeFlat: 0.25,
    apiKeyLast4: '9dd0',
    keyRotatedAt: daysAgo(61),
    rotationDays: 90,
    webhookUrl: 'https://api.newinsaf.pk/hooks/telr',
    settlementDays: 3,
    healthy: false,
  },
  {
    id: 'GW-PAYPAL',
    name: 'PayPal',
    type: 'Wallet',
    status: 'Sandbox',
    countries: '—',
    feePct: 3.4,
    feeFlat: 0.35,
    apiKeyLast4: '0b17',
    keyRotatedAt: daysAgo(6),
    rotationDays: 90,
    webhookUrl: 'https://sandbox.newinsaf.pk/hooks/paypal',
    settlementDays: 3,
    healthy: true,
  },
];

// ----------------------------------------------------------------------
// RECONCILIATION
// ----------------------------------------------------------------------

export const RECONCILIATION_RUNS = [
  {
    id: 'REC-1184',
    gateway: 'Stripe',
    periodStart: daysAgo(7),
    periodEnd: daysAgo(1),
    gatewayTotal: 412880,
    ledgerTotal: 412880,
    matched: 1284,
    unmatched: 0,
    status: 'Balanced',
    runAt: daysAgo(1),
  },
  {
    id: 'REC-1183',
    gateway: 'HBL Pay',
    periodStart: daysAgo(7),
    periodEnd: daysAgo(1),
    gatewayTotal: 286450,
    ledgerTotal: 285810,
    matched: 968,
    unmatched: 3,
    status: 'Variance',
    runAt: daysAgo(1),
  },
  {
    id: 'REC-1182',
    gateway: 'Telr',
    periodStart: daysAgo(7),
    periodEnd: daysAgo(1),
    gatewayTotal: 74220,
    ledgerTotal: 74220,
    matched: 212,
    unmatched: 0,
    status: 'Balanced',
    runAt: daysAgo(1),
  },
  {
    id: 'REC-1179',
    gateway: 'Stripe',
    periodStart: daysAgo(14),
    periodEnd: daysAgo(8),
    gatewayTotal: 388140,
    ledgerTotal: 386990,
    matched: 1201,
    unmatched: 2,
    status: 'Investigating',
    runAt: daysAgo(8),
  },
  {
    id: 'REC-1175',
    gateway: 'HBL Pay',
    periodStart: daysAgo(21),
    periodEnd: daysAgo(15),
    gatewayTotal: 271300,
    ledgerTotal: 271300,
    matched: 912,
    unmatched: 0,
    status: 'Resolved',
    runAt: daysAgo(15),
  },
];

export const UNMATCHED_ITEMS = [
  {
    id: 'UM-551',
    runId: 'REC-1183',
    reference: 'BK-20822',
    gateway: 'HBL Pay',
    gatewayAmount: 620,
    ledgerAmount: 0,
    reason: 'Settled by the gateway, never posted to the ledger.',
    city: 'Rawalpindi',
  },
  {
    id: 'UM-552',
    runId: 'REC-1183',
    reference: 'BK-20744',
    gateway: 'HBL Pay',
    gatewayAmount: 780,
    ledgerAmount: 790,
    reason: 'Amount mismatch — $10 gateway fee posted twice.',
    city: 'Faisalabad',
  },
  {
    id: 'UM-553',
    runId: 'REC-1183',
    reference: 'BK-20688',
    gateway: 'HBL Pay',
    gatewayAmount: 0,
    ledgerAmount: 1270,
    reason: 'Ledger entry with no matching gateway settlement.',
    city: 'Multan',
  },
  {
    id: 'UM-548',
    runId: 'REC-1179',
    reference: 'BK-20510',
    gateway: 'Stripe',
    gatewayAmount: 980,
    ledgerAmount: 0,
    reason: 'Chargeback deducted before the ledger caught up.',
    city: 'Lahore',
  },
  {
    id: 'UM-549',
    runId: 'REC-1179',
    reference: 'BK-20488',
    gateway: 'Stripe',
    gatewayAmount: 170,
    ledgerAmount: 0,
    reason: 'Partial refund posted to the wrong period.',
    city: 'Rawalpindi',
  },
];

// ----------------------------------------------------------------------
// WITHHELD FUNDS, PENALTIES & DEDUCTIONS
// ----------------------------------------------------------------------

export const WITHHOLDINGS = [
  {
    id: 'WH-2210',
    entityType: 'Owner',
    entityName: 'Skyline Residences',
    entityRef: 'OW-2210',
    city: 'Lahore',
    type: 'Hold',
    amount: 4800,
    reason: 'Payout held pending an open dispute on BK-20510.',
    status: 'Active',
    appliedAt: daysAgo(12),
    releaseAt: daysFromNow(9),
    appliedBy: 'Omar Siddiqui',
  },
  {
    id: 'WH-3317',
    entityType: 'Owner',
    entityName: 'Harbour View Apartments',
    entityRef: 'OW-3317',
    city: 'Karachi',
    type: 'Penalty',
    amount: 1500,
    reason: 'Three host cancellations inside 48 hours.',
    status: 'Active',
    appliedAt: daysAgo(9),
    releaseAt: null,
    appliedBy: 'Sarah Whitfield',
  },
  {
    id: 'WH-3391',
    entityType: 'Driver',
    entityName: 'Kamran Aslam',
    entityRef: 'DRV-3391',
    city: 'Islamabad',
    type: 'Deduction',
    amount: 320,
    reason: 'Cleaning charge recovered after a customer complaint.',
    status: 'Applied',
    appliedAt: daysAgo(18),
    releaseAt: null,
    appliedBy: 'Hamza Riaz',
  },
  {
    id: 'WH-2884',
    entityType: 'Owner',
    entityName: 'Desert Rose Villas',
    entityRef: 'OW-2884',
    city: 'Dubai',
    type: 'Hold',
    amount: 9200,
    reason: 'Licence expired — payouts frozen until renewed.',
    status: 'Active',
    appliedAt: daysAgo(21),
    releaseAt: null,
    appliedBy: 'Sarah Whitfield',
  },
  {
    id: 'WH-2019',
    entityType: 'Driver',
    entityName: 'Adeel Shah',
    entityRef: 'DRV-2019',
    city: 'Karachi',
    type: 'Penalty',
    amount: 600,
    reason: 'Repeated late pickups in the Clifton zone.',
    status: 'Released',
    appliedAt: daysAgo(40),
    releaseAt: daysAgo(10),
    appliedBy: 'Hamza Riaz',
  },
  {
    id: 'WH-1776',
    entityType: 'Owner',
    entityName: 'Green Valley Suites',
    entityRef: 'OW-1776',
    city: 'Multan',
    type: 'Deduction',
    amount: 240,
    reason: 'Platform fee arrears from August.',
    status: 'Applied',
    appliedAt: daysAgo(33),
    releaseAt: null,
    appliedBy: 'Faisal Mirza',
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------
// Same pattern as the other super admin modules: tabs read and write here
// so edits survive while you move around. Swap for the finance API later.
// ----------------------------------------------------------------------

let rulesStore = COMMISSION_RULES;
let historyStore = COMMISSION_HISTORY;
let feeStore = FEE_CONFIG;
let batchStore = PAYOUT_BATCHES;
let scheduleStore = PAYOUT_SCHEDULES;
let thresholdStore = PAYOUT_THRESHOLDS;
let refundStore = REFUND_REQUESTS;
let disputeStore = DISPUTES;
let gatewayStore = GATEWAYS;
let withholdingStore = WITHHOLDINGS;

let sequence = 0;
const nextId = (prefix) => {
  sequence += 1;
  return `${prefix}-${Date.now().toString().slice(-5)}${sequence}`;
};

export const getCommissionRules = () => rulesStore;
export const saveCommissionRules = (next) => {
  rulesStore = next;
};

export const getCommissionHistory = () => historyStore;
export const pushCommissionHistory = (entry) => {
  historyStore = [{ id: nextId('CH'), changedAt: new Date().toISOString(), ...entry }, ...historyStore];
};

export const getFeeConfig = () => feeStore;
export const saveFeeConfig = (next) => {
  feeStore = next;
};

export const getPayoutBatches = () => batchStore;
export const savePayoutBatches = (next) => {
  batchStore = next;
};

export const getPayoutSchedules = () => scheduleStore;
export const savePayoutSchedules = (next) => {
  scheduleStore = next;
};

export const getPayoutThresholds = () => thresholdStore;
export const savePayoutThresholds = (next) => {
  thresholdStore = next;
};

export const getRefundRequests = () => refundStore;
export const saveRefundRequests = (next) => {
  refundStore = next;
};

export const getDisputes = () => disputeStore;
export const saveDisputes = (next) => {
  disputeStore = next;
};

export const getGateways = () => gatewayStore;
export const saveGateways = (next) => {
  gatewayStore = next;
};

export const getWithholdings = () => withholdingStore;
export const saveWithholdings = (next) => {
  withholdingStore = next;
};

export const newRuleId = () => nextId('CR');
export const newBatchId = () => nextId('PB');
