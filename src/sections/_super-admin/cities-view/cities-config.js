import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Cities & Zones — where the platform operates. A city carries its own
// geo-fenced zones, commission and tax overrides, scoped administrators,
// seasonal rules and a launch checklist.
// ----------------------------------------------------------------------

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = false;
export const ENABLE_SORTING = false;

// ----------------------------------------------------------------------
// STATUS
// ----------------------------------------------------------------------

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Live', label: 'Live', color: 'success' },
  { value: 'Paused', label: 'Paused', color: 'warning' },
  { value: 'Planned', label: 'Planned', color: 'info' },
];

export const STATUS_COLOR = {
  Live: 'success',
  Paused: 'warning',
  Planned: 'info',
};

// A city can never be more live than the country it sits in
export function getEffectiveCityStatus(city, country) {
  if (!country || country.status === 'Live') return city?.status;
  if (country.status === 'Paused') return 'Paused';
  return city?.status === 'Live' ? 'Planned' : city?.status;
}

export function getStatusReason(city, country) {
  if (country && country.status === 'Paused' && city?.status !== 'Paused') return `${country.name} is paused`;
  return city?.pauseReason ?? null;
}

// ----------------------------------------------------------------------
// ZONES
// ----------------------------------------------------------------------

export const ZONE_TYPES = [
  {
    value: 'operating',
    label: 'Operating zone',
    short: 'Operating',
    color: 'success',
    icon: 'solar:map-point-bold',
    description: 'Bookings are allowed inside this fence.',
  },
  {
    value: 'service',
    label: 'Driver service area',
    short: 'Service',
    color: 'info',
    icon: 'solar:bus-bold',
    description: 'Where drivers cover pickups and drop-offs.',
  },
  {
    value: 'restricted',
    label: 'Restricted area',
    short: 'Restricted',
    color: 'error',
    icon: 'solar:forbidden-circle-bold',
    description: 'Blocked — no pickups or listings inside this fence.',
  },
];

export const ZONE_TYPE_MAP = Object.fromEntries(ZONE_TYPES.map((type) => [type.value, type]));

export const ZONE_STATUS_COLOR = { Active: 'success', Paused: 'default' };

export function getZoneCounts(city) {
  return (city?.zones ?? []).reduce(
    (acc, item) => {
      acc[item.type] = (acc[item.type] || 0) + 1;
      return acc;
    },
    { operating: 0, service: 0, restricted: 0 }
  );
}

// Average coverage across the zones that drivers actually serve
export function getDriverCoverage(city) {
  const served = (city?.zones ?? []).filter((item) => item.type !== 'restricted');
  if (!served.length) return 0;
  return Math.round(served.reduce((sum, item) => sum + (item.driverCoverage || 0), 0) / served.length);
}

// ----------------------------------------------------------------------
// COMMISSION & FEES
// ----------------------------------------------------------------------
// Mirrors the platform rates on the dashboard's Commission Master. A null
// on a city means "inherit the platform rate".
// ----------------------------------------------------------------------

export const PLATFORM_COMMISSION = { stays: 12, cars: 15, combo: 10 };

export const COMMISSION_VERTICALS = [
  { value: 'stays', label: 'Stays', icon: 'solar:home-2-bold' },
  { value: 'cars', label: 'Cars', icon: 'solar:bus-bold' },
  { value: 'combo', label: 'Combo', icon: 'solar:box-bold' },
];

export function getEffectiveCommission(city) {
  return COMMISSION_VERTICALS.reduce((acc, vertical) => {
    const override = city?.commission?.[vertical.value];
    acc[vertical.value] = { rate: override ?? PLATFORM_COMMISSION[vertical.value], isOverride: override != null };
    return acc;
  }, {});
}

export function countCommissionOverrides(city) {
  return COMMISSION_VERTICALS.filter((vertical) => city?.commission?.[vertical.value] != null).length;
}

// ----------------------------------------------------------------------
// CITY ADMINISTRATORS
// ----------------------------------------------------------------------
// Scope is what the admin may do *in this city only*.
// ----------------------------------------------------------------------

export const CITY_ADMIN_SCOPES = [
  { value: 'City Manager', label: 'City Manager', description: 'Full control of this city — zones, pricing and supply.', color: 'primary' },
  { value: 'Operations', label: 'Operations', description: 'Bookings, drivers and listings in this city.', color: 'secondary' },
  { value: 'Support', label: 'Support', description: 'Tickets and customer lookups for this city.', color: 'info' },
  { value: 'Finance', label: 'Finance', description: 'Payouts and reconciliation for this city.', color: 'success' },
];

export const CITY_ADMIN_SCOPE_MAP = Object.fromEntries(CITY_ADMIN_SCOPES.map((scope) => [scope.value, scope]));

// ----------------------------------------------------------------------
// SEASONAL & PEAK RULES
// ----------------------------------------------------------------------

export const SEASONAL_STATUS_COLOR = { Active: 'success', Scheduled: 'info', Expired: 'default' };

export const SEASONAL_APPLIES_TO = [
  { value: 'all', label: 'Stays & cars' },
  { value: 'stays', label: 'Stays only' },
  { value: 'cars', label: 'Cars only' },
];

// Status follows the dates, so a rule starts and ends on its own
export function getSeasonalStatus(rule, now = Date.now()) {
  const start = new Date(rule.startDate).getTime();
  const end = new Date(rule.endDate).getTime();

  if (now < start) return 'Scheduled';
  if (now > end) return 'Expired';
  return 'Active';
}

// ----------------------------------------------------------------------
// FORMATTERS
// ----------------------------------------------------------------------

export const fUsd = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value ?? 0);

export const fPct = (value) => `${value ?? 0}%`;

export const fSignedPct = (value) => `${value > 0 ? '+' : ''}${value ?? 0}%`;

// ----------------------------------------------------------------------
// Period-over-period change for the KPI cards. Returns undefined when
// there is nothing to compare against, so the card omits its trend chip
// rather than showing a made-up movement.
// ----------------------------------------------------------------------

export function trend(current, previous) {
  if (previous == null) return undefined;
  if (previous === 0) return current > 0 ? 100 : undefined;

  return Number((((current - previous) / previous) * 100).toFixed(1));
}

// ----------------------------------------------------------------------
// TABLES
// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', width: 60 },
  { id: 'name', label: 'City', minWidth: 200 },
  { id: 'country', label: 'Country', minWidth: 150 },
  { id: 'status', label: 'Status', minWidth: 140 },
  { id: 'commission', label: 'Commission', minWidth: 150 },
  { id: 'gmv', label: 'GMV', align: 'right', minWidth: 110 },
  { id: 'action', label: 'Actions', width: 170 },
];

export const COUNTRY_TABLE_HEAD = [
  { id: 'name', label: 'Country', minWidth: 220 },
  { id: 'status', label: 'Status' },
  { id: 'cities', label: 'Cities', minWidth: 150 },
  { id: 'currency', label: 'Currency' },
  { id: 'vat', label: 'Default VAT', align: 'right' },
  { id: 'regulator', label: 'Regulator', minWidth: 220 },
  { id: 'launched', label: 'Launched' },
  { id: 'action', label: 'Actions', width: 140 },
];

// ----------------------------------------------------------------------
// FILTERS
// ----------------------------------------------------------------------
// Country options are filled in from the live countries list by the view.
// ----------------------------------------------------------------------

export const CITIES_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by city, country or region...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'country',
    label: 'Country',
    options: [],
    size: 'small',
  }),
];

export const DEFAULT_FILTERS = CITIES_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
