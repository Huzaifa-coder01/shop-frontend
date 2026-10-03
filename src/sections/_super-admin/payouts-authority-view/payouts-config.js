import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = false;

export const ENABLE_SORTING = false;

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

export const isReleasable = (status) => status === 'Approved' || status === 'Processing';
export const isHoldable = (status) => status === 'Pending' || status === 'Approved';

export const PAYOUT_METHODS = ['Stripe', 'Bank Transfer', 'Wallet', 'Manual'];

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

export const DEFAULT_FILTERS = PAYOUT_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

export function getMembersProgressLabel(payout) {
  const total = payout.members?.length || 0;
  if (!total) return '—';

  const paid = payout.members.filter((currentMember) => currentMember.status === 'Paid').length;
  return `${paid} of ${total} Paid`;
}
