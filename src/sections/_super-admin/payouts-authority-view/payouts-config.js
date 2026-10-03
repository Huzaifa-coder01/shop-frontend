import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false

// ----------------------------------------------------------------------
// Column sorting. Set to false for modules where the API result order
// should be shown as-is (e.g. already sorted, or sorting doesn't apply).
// ----------------------------------------------------------------------
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------

export const PAYOUT_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Property Booking', label: 'Property Booking', color: 'primary' },
  { value: 'Vehicle Booking', label: 'Vehicle Booking', color: 'info' },
  { value: 'Driver Payout', label: 'Driver Payout', color: 'success' },
  { value: 'Security Deposit', label: 'Security Deposit', color: 'warning' },
];

// A payout moves: Pending → Approved → Processing → Paid. It can be put
// On Hold at any point before it is paid, and can still fail, be
// refunded or be disputed afterwards.
export const PAYOUT_STATUS_OPTIONS = [
  { value: 'Pending', label: 'Pending Approval' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Processing', label: 'Processing' },
  { value: 'Paid', label: 'Paid' },
  { value: 'On Hold', label: 'On Hold' },
  { value: 'Failed', label: 'Failed' },
  { value: 'Refunded', label: 'Refunded' },
  { value: 'Disputed', label: 'Disputed' },
];

// Colour coding used consistently for the Status badge everywhere it
// appears (table row, detail modal header, per-member breakdown).
export const STATUS_COLOR = {
  Pending: 'warning',
  Approved: 'info',
  Processing: 'info',
  Paid: 'success',
  'On Hold': 'warning',
  Failed: 'error',
  Refunded: 'secondary',
  Disputed: 'error',
};

// A payout that has not been paid yet can still be released or held
export const isReleasable = (status) => status === 'Approved' || status === 'Processing';
export const isHoldable = (status) => status === 'Pending' || status === 'Approved';

export const PAYOUT_METHODS = ['Stripe', 'Bank Transfer', 'Wallet', 'Manual'];

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 80 },
  { id: 'id', label: 'Payout ID', width: 170 },
  { id: 'type', label: 'Type', width: 180 },
  { id: 'title', label: 'Booking / Contract' },
  { id: 'ownerName', label: 'Payee' },
  { id: 'category', label: 'Category' },
  { id: 'totalAmount', label: 'Gross', align: 'right' },
  { id: 'commissionAmount', label: 'Commission', align: 'right' },
  { id: 'netPayout', label: 'Net Payout', align: 'right' },
  { id: 'status', label: 'Status' },
  { id: 'approvedBy', label: 'Approved By', minWidth: 160 },
  { id: 'payoutSchedule', label: 'Schedule', minWidth: 120 },
  { id: 'createdAt', label: 'Updated' },
  { id: 'action', label: 'Actions', width: 130 },
];

// ----------------------------------------------------------------------
// Filter fields. `type` reuses the tabbed "status" filter type so it
// renders as tabs (StatusTabsFilterWrapper only checks `field.type`, not
// the semantic key), while `status` itself is a multi-select dropdown in
// the toolbar since a payout list is filtered to several statuses
// at once far more often than to a single one.
// ----------------------------------------------------------------------
export const PAYOUT_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: PAYOUT_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Payout ID, booking, payee, or category...',
    size: 'small',
  }),

  createFilterField.multiSelect({
    key: 'status',
    label: 'Status',
    options: PAYOUT_STATUS_OPTIONS,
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
export const DEFAULT_FILTERS = PAYOUT_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

export function getMembersProgressLabel(payout) {
  const total = payout.members?.length || 0;
  if (!total) return '—';

  const paid = payout.members.filter((currentMember) => currentMember.status === 'Paid').length;
  return `${paid} of ${total} Paid`;
}
