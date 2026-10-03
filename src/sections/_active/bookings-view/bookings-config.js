import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { GROUPS_DUMMY_DATA } from 'src/sections/_active/groups-view/mocks/mock-data';

// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false

// ----------------------------------------------------------------------
// Column sorting. Kept off for now, matching the rest of the admin
// panel's tables (Transactions, Groups, Users all show API/mock order
// as-is rather than exposing header sorting).
// ----------------------------------------------------------------------
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------

export const BOOKING_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'stay', label: 'Stay', color: 'primary' },
  { value: 'car', label: 'Car', color: 'success' },
  { value: 'combo', label: 'Combo', color: 'info' },
];

export const BOOKING_STATUS_OPTIONS = [
  { value: 'instant', label: 'Instant' },
  { value: 'enquiry', label: 'Enquiry' },
];

export function getBookingTypeValue(row) {
  const value = row?.bookingType || row?.cardType || 'stay';

  if (value === 'stay' || value === 'car' || value === 'combo') return value;
  if (value === 'Instant') return 'stay';
  if (value === 'Fund') return 'car';
  if (value === 'Combo') return 'combo';

  return String(value).toLowerCase();
}

export function getBookingStatusValue(row) {
  const value = row?.status || 'instant';

  if (['Ready', 'Active', 'Used'].includes(value)) return 'instant';
  if (['Expired', 'Closed', 'Frozen'].includes(value)) return 'enquiry';
  if (value === 'instant' || value === 'enquiry') return value;

  return String(value).toLowerCase();
}

// Colour coding used consistently for the Status badge everywhere it
// appears (table row, detail modal header).
export const STATUS_COLOR = {
  instant: 'success',
  enquiry: 'warning',
  Ready: 'info',
  Active: 'warning',
  Used: 'success',
  Expired: 'default',
  Closed: 'default',
  Frozen: 'error',
};

export const NETWORK_ICON = {
  Visa: 'logos:visa',
  Mastercard: 'logos:mastercard',
};

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Booking ID', width: 150 },
  { id: 'cardType', label: 'Type', width: 100 },
  { id: 'linkedReference', label: 'Reference', minWidth: 180 },
  { id: 'groupName', label: 'Customer' },
  { id: 'status', label: 'Status' },
  { id: 'balance', label: 'Total', align: 'right', minWidth: 140 },
  { id: 'contributorsCount', label: 'Party', minWidth: 130 },
  { id: 'maskedCardNumber', label: 'Stay / Car' },
  { id: 'network', label: 'Channel' },
  { id: 'walletProvisioning', label: 'Notes', minWidth: 100 },
  { id: 'issuedAt', label: 'Booked' },
  { id: 'closedAt', label: 'Updated' },
  { id: 'action', label: 'Actions', width: 130 },
];

// ----------------------------------------------------------------------
// Filter fields. `cardType` reuses the tabbed "status" filter type so it
// renders as tabs (StatusTabsFilterWrapper only checks `field.type`, not
// the semantic key), while `status` itself is a multi-select dropdown in
// the toolbar since a card list is filtered to several statuses at once
// far more often than to a single one.
// ----------------------------------------------------------------------
export const BOOKINGS_FILTER_FIELDS = [
  createFilterField.status({
    key: 'cardType',
    label: 'Card Type',
    options: BOOKING_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by booking ID, customer, stay, car, or reference...',
    size: 'small',
  }),

  createFilterField.multiSelect({
    key: 'status',
    label: 'Status',
    options: BOOKING_STATUS_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Issued From',
    endLabel: 'Issued To',
    size: 'small',
  }),

  createFilterField.custom({
    key: 'amountRange',
    label: 'Balance Range',
    defaultValue: { min: '', max: '' },
    component: AmountRangeFilter,
    size: 'small',
    formatter: (value) => `£${value?.min || 0} - £${value?.max || '∞'}`,
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = BOOKINGS_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

export function getLinkedReference(card) {
  const type = getBookingTypeValue(card);
  if (type === 'combo') return card.comboLabel || card.linkedTransactionTitle || 'Stay + Car';
  if (type === 'stay') return card.propertyName || card.linkedTransactionTitle || 'Stay booking';
  if (type === 'car') return card.carName || card.linkedTransactionTitle || 'Car booking';
  return card.linkedTransactionTitle || 'Booking';
}

export function getContributorsCount(card) {
  if (card.bookingType === 'combo') return card.partyCount || 2 || 2;
  return card.partyCount || card.contributors?.length || card.guests || 1;
}

export function getBalanceLabel(card) {
  const type = getBookingTypeValue(card);
  if (type === 'combo') return 'Booking total';
  if (type === 'stay') return 'Stay total';
  if (type === 'car') return 'Car total';
  return 'Booking total';
}

// Groups share the same name strings across the admin panel's mock
// datasets, so a card's group members can be looked up directly from the
// Groups module's mock data rather than duplicating a member list here.
export function getGroupByName(groupName) {
  return GROUPS_DUMMY_DATA.find((group) => group.name === groupName) || null;
}
