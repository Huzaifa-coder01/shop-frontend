import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = false;
export const ENABLE_SORTING = false;

export const RECON_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Balanced', label: 'Balanced', color: 'success' },
  { value: 'Variance', label: 'Variance', color: 'warning' },
  { value: 'Investigating', label: 'Investigating', color: 'info' },
  { value: 'Resolved', label: 'Resolved', color: 'secondary' },
];

export const STATUS_COLOR = {
  Balanced: 'success',
  Variance: 'warning',
  Investigating: 'info',
  Resolved: 'secondary',
};

export const GATEWAY_OPTIONS = [
  { value: 'all', label: 'All Gateways' },
  { value: 'Stripe', label: 'Stripe' },
  { value: 'HBL Pay', label: 'HBL Pay' },
  { value: 'Bank Transfer', label: 'Bank Transfer' },
  { value: 'Wallet', label: 'Wallet' },
];

export const getVariance = (run) => (run?.gatewayTotal ?? 0) - (run?.ledgerTotal ?? 0);

// A run only needs a decision while it is still open
export const isOpen = (status) => status === 'Variance' || status === 'Investigating';

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Run ID', width: 130 },
  { id: 'gateway', label: 'Gateway', minWidth: 140 },
  { id: 'period', label: 'Period', minWidth: 150 },
  { id: 'gatewayTotal', label: 'Gateway Total', align: 'right', minWidth: 140 },
  { id: 'ledgerTotal', label: 'Ledger Total', align: 'right', minWidth: 140 },
  { id: 'variance', label: 'Variance', align: 'right', minWidth: 120 },
  { id: 'unmatched', label: 'Unmatched', align: 'right', minWidth: 110 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'runBy', label: 'Run By', minWidth: 140 },
  { id: 'timestamp', label: 'Completed' },
  { id: 'action', label: 'Actions', width: 90 },
];

export const RECONCILIATION_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: RECON_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Run ID, gateway, or reference...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'gateway',
    label: 'Gateway',
    options: GATEWAY_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'From',
    endLabel: 'To',
    size: 'small',
  }),
];

export const DEFAULT_FILTERS = RECONCILIATION_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
