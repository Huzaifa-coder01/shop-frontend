import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;

export const ENABLE_SORTING = false;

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

export const DEFAULT_FILTERS = PAYMENT_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

export function getMembersProgressLabel(payment) {
  const total = payment.members?.length || 0;
  if (!total) return '—';

  const paid = payment.members.filter((currentMember) => currentMember.status === 'Paid').length;
  return `${paid} of ${total} Paid`;
}
