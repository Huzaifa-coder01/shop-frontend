import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false

// ----------------------------------------------------------------------
// Column sorting. Set to false for modules where the API result order
// should be shown as-is (e.g. already sorted, or sorting doesn't apply).
// ----------------------------------------------------------------------
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------

export const PAYMENT_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Property Booking', label: 'Property Booking', color: 'primary' },
  { value: 'Vehicle Booking', label: 'Vehicle Booking', color: 'info' },
  { value: 'Driver Payout', label: 'Driver Payout', color: 'success' },
  { value: 'Security Deposit', label: 'Security Deposit', color: 'warning' },
];

export const PAYMENT_STATUS_OPTIONS = [
  { value: 'Held', label: 'Held' },
  { value: 'Releasable', label: 'Releasable' },
  { value: 'Released', label: 'Released' },
  { value: 'Refunded', label: 'Refunded' },
  { value: 'Disputed', label: 'Disputed' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Failed', label: 'Failed' },
];

// Colour coding used consistently for the Status badge everywhere it
// appears (table row, detail modal header, per-member breakdown).
export const STATUS_COLOR = {
  Held: 'warning',
  Releasable: 'info',
  Released: 'success',
  Refunded: 'secondary',
  Disputed: 'error',
  Pending: 'warning',
  Failed: 'error',
};

export const PAYMENT_METHODS = ['Stripe', 'Bank Transfer', 'Wallet', 'Manual'];

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 80 },
  { id: 'id', label: 'Escrow ID', width: 170 },
  { id: 'type', label: 'Type', width: 180 },
  { id: 'title', label: 'Booking / Contract' },
  { id: 'ownerName', label: 'Owner' },
  { id: 'category', label: 'Category' },
  { id: 'totalAmount', label: 'Escrow', align: 'right' },
  { id: 'commissionAmount', label: 'Commission', align: 'right' },
  { id: 'netPayout', label: 'Net Payout', align: 'right' },
  { id: 'status', label: 'Status' },
  { id: 'releaseRule', label: 'Release Rule', minWidth: 180 },
  { id: 'payoutSchedule', label: 'Payout', minWidth: 120 },
  { id: 'createdAt', label: 'Updated' },
  { id: 'action', label: 'Actions', width: 130 },
];

// ----------------------------------------------------------------------
// Filter fields. `type` reuses the tabbed "status" filter type so it
// renders as tabs (StatusTabsFilterWrapper only checks `field.type`, not
// the semantic key), while `status` itself is a multi-select dropdown in
// the toolbar since a payment list is filtered to several statuses
// at once far more often than to a single one.
// ----------------------------------------------------------------------
export const PAYMENT_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: PAYMENT_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Escrow ID, booking, owner, or category...',
    size: 'small',
  }),

  createFilterField.multiSelect({
    key: 'status',
    label: 'Status',
    options: PAYMENT_STATUS_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Created From',
    endLabel: 'Created To',
    size: 'small',
  }),

  createFilterField.custom({
    key: 'amountRange',
    label: 'Amount Range',
    defaultValue: { min: '', max: '' },
    component: AmountRangeFilter,
    size: 'small',
    formatter: (value) => `£${value?.min || 0} - £${value?.max || '∞'}`,
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = PAYMENT_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

export function getMembersProgressLabel(payment) {
  const total = payment.members?.length || 0;
  if (!total) return '—';

  const paid = payment.members.filter((currentMember) => currentMember.status === 'Paid').length;
  return `${paid} of ${total} Paid`;
}
