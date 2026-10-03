// ----------------------------------------------------------------------
// Executive analytics mock data.
//
// Everything here rolls up to the same closing month the finance module
// reports — GMV 1,842,500 and commission 221,448 — so the dashboard and
// Commission Master never disagree.
// ----------------------------------------------------------------------

import { paths } from 'src/routes/paths';

const DAY = 24 * 60 * 60 * 1000;

const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const daysFromNow = (value) => new Date(Date.now() + value * DAY).toISOString();

// ----------------------------------------------------------------------
// 3. CONFIGURABLE KPI WIDGETS
//
// The executive picks which of these sit at the top of the dashboard.
// `key` matches what the view knows how to compute.
// ----------------------------------------------------------------------

export const AVAILABLE_KPI_WIDGETS = [
  { key: 'gmv', label: 'Platform GMV', icon: 'solar:wallet-money-bold', color: 'primary', href: paths.superAdminDashboard.commission, moduleLabel: 'Commission Master' },
  { key: 'netRevenue', label: 'Net Revenue', icon: 'solar:sale-bold', color: 'secondary', href: paths.superAdminDashboard.commission, moduleLabel: 'Commission Master' },
  { key: 'takeRate', label: 'Take Rate', icon: 'solar:tag-price-bold', color: 'primary', href: paths.superAdminDashboard.commission, moduleLabel: 'Commission Master' },
  { key: 'margin', label: 'Net Margin', icon: 'solar:chart-2-bold', color: 'error', href: paths.superAdminDashboard.commission, moduleLabel: 'Commission Master' },
  { key: 'attachRate', label: 'Combo Attach Rate', icon: 'solar:link-circle-bold', color: 'success', href: paths.superAdminDashboard.cities, moduleLabel: 'Cities & Zones' },
  { key: 'bookings', label: 'Bookings', icon: 'solar:calendar-bold', color: 'info', href: paths.superAdminDashboard.cities, moduleLabel: 'Cities & Zones' },
  // Acquisition analytics have no module of their own yet, so this one
  // deliberately leads nowhere rather than somewhere misleading.
  { key: 'ltvCac', label: 'LTV : CAC', icon: 'solar:users-group-rounded-bold', color: 'warning' },
  { key: 'citiesLive', label: 'Cities Live', icon: 'solar:city-bold', color: 'info', href: paths.superAdminDashboard.cities, moduleLabel: 'Cities & Zones' },
  { key: 'supply', label: 'Active Listings', icon: 'solar:home-2-bold', color: 'success'},
  { key: 'refundRate', label: 'Refund Rate', icon: 'solar:restart-bold', color: 'warning', href: paths.superAdminDashboard.payout, moduleLabel: 'Payout Authority' },
];

// What a new executive sees before they pick their own
export const DEFAULT_KPI_KEYS = ['gmv', 'netRevenue', 'takeRate', 'margin', 'attachRate', 'ltvCac'];

// ----------------------------------------------------------------------
// 4. PROFIT & LOSS BY CITY, CATEGORY AND PERIOD
// ----------------------------------------------------------------------

export const PNL_PERIODS = [
  { value: 'month', label: 'This month' },
  { value: 'quarter', label: 'This quarter' },
  { value: 'year', label: 'Year to date' },
];

// Revenue less direct costs, per city. The month column sums to the
// 1,842,500 GMV and 221,448 commission the finance module closes on.
export const PNL_BY_CITY = {
  month: [
    { id: 'CITY-LHE', name: 'Lahore', gmv: 486200, revenue: 62400, costs: 24800, marketing: 9400 },
    { id: 'CITY-KHI', name: 'Karachi', gmv: 412800, revenue: 52100, costs: 21200, marketing: 8200 },
    { id: 'CITY-DXB', name: 'Dubai', gmv: 398400, revenue: 54200, costs: 19600, marketing: 11800 },
    { id: 'CITY-ISB', name: 'Islamabad', gmv: 248600, revenue: 31400, costs: 12900, marketing: 5100 },
    { id: 'CITY-IST', name: 'Istanbul', gmv: 152400, revenue: 12150, costs: 9800, marketing: 6400 },
    { id: 'CITY-AUH', name: 'Abu Dhabi', gmv: 89400, revenue: 5900, costs: 4900, marketing: 3200 },
    { id: 'CITY-RWP', name: 'Rawalpindi', gmv: 34200, revenue: 2100, costs: 1900, marketing: 900 },
    { id: 'CITY-SHJ', name: 'Sharjah', gmv: 20500, revenue: 1198, costs: 1100, marketing: 600 },
  ],
  quarter: [
    { id: 'CITY-LHE', name: 'Lahore', gmv: 1412600, revenue: 181200, costs: 72400, marketing: 28200 },
    { id: 'CITY-KHI', name: 'Karachi', gmv: 1198400, revenue: 151800, costs: 61800, marketing: 24600 },
    { id: 'CITY-DXB', name: 'Dubai', gmv: 1142800, revenue: 156400, costs: 57200, marketing: 35400 },
    { id: 'CITY-ISB', name: 'Islamabad', gmv: 721400, revenue: 91200, costs: 37600, marketing: 15300 },
    { id: 'CITY-IST', name: 'Istanbul', gmv: 438200, revenue: 35400, costs: 28600, marketing: 19200 },
    { id: 'CITY-AUH', name: 'Abu Dhabi', gmv: 254800, revenue: 17100, costs: 14200, marketing: 9600 },
    { id: 'CITY-RWP', name: 'Rawalpindi', gmv: 98400, revenue: 6100, costs: 5500, marketing: 2700 },
    { id: 'CITY-SHJ', name: 'Sharjah', gmv: 58200, revenue: 3400, costs: 3200, marketing: 1800 },
  ],
  year: [
    { id: 'CITY-LHE', name: 'Lahore', gmv: 5284600, revenue: 678200, costs: 271000, marketing: 105600 },
    { id: 'CITY-KHI', name: 'Karachi', gmv: 4482600, revenue: 568400, costs: 231400, marketing: 92100 },
    { id: 'CITY-DXB', name: 'Dubai', gmv: 4128400, revenue: 565200, costs: 206800, marketing: 128200 },
    { id: 'CITY-ISB', name: 'Islamabad', gmv: 2698200, revenue: 341400, costs: 140800, marketing: 57400 },
    { id: 'CITY-IST', name: 'Istanbul', gmv: 1584200, revenue: 128600, costs: 103400, marketing: 69800 },
    { id: 'CITY-AUH', name: 'Abu Dhabi', gmv: 912400, revenue: 61400, costs: 51200, marketing: 34600 },
    { id: 'CITY-RWP', name: 'Rawalpindi', gmv: 354800, revenue: 22100, costs: 19800, marketing: 9800 },
    { id: 'CITY-SHJ', name: 'Sharjah', gmv: 198400, revenue: 11600, costs: 10900, marketing: 6200 },
  ],
};

export const PNL_BY_CATEGORY = {
  month: [
    { id: 'stays', name: 'Stays', gmv: 1042800, revenue: 128400, costs: 48200, marketing: 22400 },
    { id: 'cars', name: 'Cars', gmv: 548200, revenue: 71200, costs: 32600, marketing: 16800 },
    { id: 'combo', name: 'Combo', gmv: 251500, revenue: 21848, costs: 15400, marketing: 6400 },
  ],
  quarter: [
    { id: 'stays', name: 'Stays', gmv: 3128400, revenue: 384600, costs: 144800, marketing: 68200 },
    { id: 'cars', name: 'Cars', gmv: 1642800, revenue: 213400, costs: 97800, marketing: 50400 },
    { id: 'combo', name: 'Combo', gmv: 753600, revenue: 65400, costs: 46100, marketing: 19200 },
  ],
  year: [
    { id: 'stays', name: 'Stays', gmv: 11284600, revenue: 1386200, costs: 522400, marketing: 246800 },
    { id: 'cars', name: 'Cars', gmv: 5928400, revenue: 769800, costs: 352600, marketing: 181200 },
    { id: 'combo', name: 'Combo', gmv: 2718200, revenue: 235800, costs: 166200, marketing: 69200 },
  ],
};

// ----------------------------------------------------------------------
// 5. COMBO ATTACH RATE — the platform's core health metric
//
// The share of stay bookings that also took a car. Everything the
// business is built on rests on this number moving.
// ----------------------------------------------------------------------

export const ATTACH_RATE = {
  current: 24.8,
  previous: 22.1,
  target: 30,
  categories: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  series: [14.2, 15.8, 16.4, 17.9, 18.6, 19.8, 20.4, 21.2, 21.8, 22.1, 23.4, 24.8],
  byCity: [
    { name: 'Dubai', rate: 34.2 },
    { name: 'Lahore', rate: 28.6 },
    { name: 'Abu Dhabi', rate: 26.1 },
    { name: 'Karachi', rate: 23.4 },
    { name: 'Islamabad', rate: 21.8 },
    { name: 'Istanbul', rate: 16.2 },
  ],
};

// ----------------------------------------------------------------------
// 6. CUSTOMER ACQUISITION COST AND LIFETIME VALUE
// ----------------------------------------------------------------------

export const UNIT_ECONOMICS = {
  cac: 28.4,
  previousCac: 31.2,
  ltv: 186.2,
  previousLtv: 171.4,
  paybackMonths: 4.2,
  categories: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  cacSeries: [38.4, 37.1, 36.2, 34.8, 34.1, 33.2, 32.6, 32.1, 31.8, 31.2, 29.8, 28.4],
  ltvSeries: [128.4, 134.2, 139.8, 144.6, 149.2, 154.8, 158.4, 162.9, 167.2, 171.4, 178.6, 186.2],
  byChannel: [
    { channel: 'Organic', cac: 8.2, ltv: 198.4, customers: 18420 },
    { channel: 'Referral', cac: 14.6, ltv: 214.2, customers: 9840 },
    { channel: 'Paid search', cac: 42.8, ltv: 176.2, customers: 12680 },
    { channel: 'Paid social', cac: 51.4, ltv: 158.6, customers: 8420 },
    { channel: 'Partnerships', cac: 22.1, ltv: 192.8, customers: 4280 },
  ],
};

// ----------------------------------------------------------------------
// 7. COHORT RETENTION AND REPEAT BOOKING
//
// Each row is the month a customer first booked; each column is how many
// of them were still booking N months later.
// ----------------------------------------------------------------------

export const COHORT_RETENTION = {
  months: ['M0', 'M1', 'M2', 'M3', 'M4', 'M5'],
  cohorts: [
    { cohort: 'Mar', size: 4820, values: [100, 42, 31, 26, 22, 19] },
    { cohort: 'Apr', size: 5240, values: [100, 44, 33, 28, 24, null] },
    { cohort: 'May', size: 5680, values: [100, 46, 35, 29, null, null] },
    { cohort: 'Jun', size: 6120, values: [100, 48, 37, null, null, null] },
    { cohort: 'Jul', size: 6840, values: [100, 51, null, null, null, null] },
    { cohort: 'Aug', size: 7240, values: [100, null, null, null, null, null] },
  ],
  repeatRate: 38.4,
  previousRepeatRate: 34.2,
  averageBookingsPerCustomer: 2.4,
};

// ----------------------------------------------------------------------
// 8. SUPPLY GROWTH — owners, listings, vehicles, drivers
// ----------------------------------------------------------------------

export const SUPPLY_GROWTH = {
  categories: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  series: [
    { name: 'Owners', data: [842, 918, 1024, 1142, 1268, 1412] },
    { name: 'Listings', data: [3420, 3810, 4280, 4820, 5410, 6120] },
    { name: 'Vehicles', data: [1280, 1420, 1610, 1840, 2080, 2340] },
    { name: 'Drivers', data: [684, 742, 818, 904, 1012, 1128] },
  ],
  current: { owners: 1412, listings: 6120, vehicles: 2340, drivers: 1128 },
  previous: { owners: 1268, listings: 5410, vehicles: 2080, drivers: 1012 },
};

// ----------------------------------------------------------------------
// 9. CANCELLATION, REFUND AND DISPUTE TRENDS
// ----------------------------------------------------------------------

export const LOSS_TRENDS = {
  categories: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  series: [
    { name: 'Cancellations', data: [4.8, 4.6, 4.9, 4.4, 4.1, 3.8] },
    { name: 'Refunds', data: [2.4, 2.6, 2.3, 2.1, 2.2, 1.9] },
    { name: 'Disputes', data: [0.8, 0.9, 1.1, 0.9, 0.7, 0.6] },
  ],
  current: { cancellationRate: 3.8, refundRate: 1.9, disputeRate: 0.6 },
  previous: { cancellationRate: 4.1, refundRate: 2.2, disputeRate: 0.7 },
  topReasons: [
    { reason: 'Guest changed plans', share: 34 },
    { reason: 'Owner cancelled', share: 22 },
    { reason: 'Payment failed', share: 18 },
    { reason: 'Property not as described', share: 14 },
    { reason: 'Vehicle unavailable', share: 12 },
  ],
};

// ----------------------------------------------------------------------
// 10. FUNNEL AND CONVERSION ANALYTICS
// ----------------------------------------------------------------------

export const CONVERSION_FUNNEL = {
  steps: [
    { label: 'Search', count: 482600 },
    { label: 'Listing viewed', count: 186400 },
    { label: 'Checkout started', count: 48200 },
    { label: 'Payment attempted', count: 32800 },
    { label: 'Booking confirmed', count: 28640 },
  ],
  previousConversion: 5.4,
};

// ----------------------------------------------------------------------
// 11, 12. SAVED VIEWS AND SCHEDULED REPORTS
// ----------------------------------------------------------------------

export const SAVED_REPORTS = [
  {
    id: 'RPT-01',
    name: 'Weekly executive summary',
    description: 'GMV, net revenue, attach rate and supply, all cities',
    owner: 'Sarah Whitfield',
    dimensions: ['City', 'Category'],
    metrics: ['GMV', 'Net revenue', 'Attach rate'],
    schedule: 'Every Monday 08:00',
    recipients: ['board@newinsaf.pk', 'sarah@newinsaf.pk'],
    lastRunAt: daysAgo(2),
    nextRunAt: daysFromNow(5),
    enabled: true,
  },
  {
    id: 'RPT-02',
    name: 'City P&L pack',
    description: 'Revenue less direct and marketing cost, per city',
    owner: 'Ayesha Khan',
    dimensions: ['City', 'Period'],
    metrics: ['Revenue', 'Costs', 'Contribution'],
    schedule: 'First of the month 06:00',
    recipients: ['finance@newinsaf.pk'],
    lastRunAt: daysAgo(14),
    nextRunAt: daysFromNow(16),
    enabled: true,
  },
  {
    id: 'RPT-03',
    name: 'Supply growth tracker',
    description: 'Owners, listings, vehicles and drivers added',
    owner: 'Omar Siddiqui',
    dimensions: ['City'],
    metrics: ['Owners', 'Listings', 'Vehicles', 'Drivers'],
    schedule: 'Every Friday 17:00',
    recipients: ['growth@newinsaf.pk', 'ops@newinsaf.pk'],
    lastRunAt: daysAgo(4),
    nextRunAt: daysFromNow(3),
    enabled: true,
  },
  {
    id: 'RPT-04',
    name: 'Refund & dispute review',
    description: 'Loss rates with the reasons behind them',
    owner: 'Layla Ahmed',
    dimensions: ['City', 'Reason'],
    metrics: ['Cancellation rate', 'Refund rate', 'Dispute rate'],
    schedule: 'Every second Tuesday',
    recipients: ['risk@newinsaf.pk'],
    lastRunAt: daysAgo(9),
    nextRunAt: daysFromNow(5),
    enabled: false,
  },
  {
    id: 'RPT-05',
    name: 'Cohort retention deep dive',
    description: 'Repeat booking by acquisition month and channel',
    owner: 'Sarah Whitfield',
    dimensions: ['Cohort', 'Channel'],
    metrics: ['Retention', 'Repeat rate', 'LTV'],
    schedule: 'Manual only',
    recipients: [],
    lastRunAt: daysAgo(21),
    nextRunAt: null,
    enabled: false,
  },
];

export const REPORT_DIMENSIONS = ['City', 'Country', 'Category', 'Channel', 'Owner', 'Period', 'Cohort', 'Reason'];

export const REPORT_METRICS = ['GMV', 'Net revenue', 'Commission', 'Take rate', 'Contribution', 'Attach rate', 'Bookings', 'CAC', 'LTV', 'Retention', 'Refund rate'];

// ----------------------------------------------------------------------
// 13. DATA EXPORT AND READ-ONLY ANALYTICS API
// ----------------------------------------------------------------------

export const DATA_ACCESS = {
  exports: [
    { id: 'DX-01', name: 'Full platform export', format: 'NDJSON', sizeGb: 512.4, lastRunAt: daysAgo(12) },
    { id: 'DX-02', name: 'Finance ledger', format: 'CSV · Xero · QuickBooks', sizeGb: 2.1, lastRunAt: daysAgo(1) },
    { id: 'DX-03', name: 'Analytics warehouse sync', format: 'Parquet', sizeGb: 148, lastRunAt: daysAgo(1) },
  ],
  api: {
    baseUrl: 'https://api.newinsaf.pk/v1/analytics',
    keysIssued: 4,
    readOnly: true,
    callsMonth: 184200,
    rateLimit: '600 requests per minute',
    consumers: ['Finance warehouse ETL', 'Board reporting sheet', 'Partner dashboard (Expedia)', 'Internal notebooks'],
  },
};

// ----------------------------------------------------------------------
// 14. REGULATORY REPORTING PACK PER JURISDICTION
// ----------------------------------------------------------------------

export const REGULATORY_PACKS = [
  {
    id: 'REG-PK',
    jurisdiction: 'Pakistan',
    code: 'PK',
    authority: 'FBR',
    filings: ['Sales tax return', 'Withholding statement', 'Annual income tax'],
    period: 'Monthly',
    dueAt: daysFromNow(9),
    lastFiledAt: daysAgo(21),
    status: 'Due',
  },
  {
    id: 'REG-AE',
    jurisdiction: 'United Arab Emirates',
    code: 'AE',
    authority: 'FTA',
    filings: ['VAT return', 'Tourism levy', 'Economic substance'],
    period: 'Quarterly',
    dueAt: daysFromNow(34),
    lastFiledAt: daysAgo(56),
    status: 'On track',
  },
  {
    id: 'REG-TR',
    jurisdiction: 'Türkiye',
    code: 'TR',
    authority: 'GİB',
    filings: ['KDV return', 'Accommodation tax'],
    period: 'Monthly',
    dueAt: daysFromNow(2),
    lastFiledAt: daysAgo(28),
    status: 'Due',
  },
  {
    id: 'REG-EU',
    jurisdiction: 'European Union',
    code: 'EU',
    authority: 'DAC7',
    filings: ['Platform operator report'],
    period: 'Annual',
    dueAt: daysFromNow(148),
    lastFiledAt: daysAgo(217),
    status: 'On track',
  },
];
