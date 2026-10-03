import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Disputes/Compliance/Audit Log: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// This module covers three glossary entries in one workflow queue rather
// than three separate modules, since they're the same shape (an issue
// against a transaction that Support/Finance work through to resolution):
//   - "Failed-Payment Queue" — contributions that didn't process, with
//     reason codes and retry controls (Support-level).
//   - "Refund" — return of funds to a contributor, issued ONLY via the
//     Stripe Refund API, never a manual bank transfer (hard SRS
//     exclusion — see the "Issue Refund (Stripe)" action label below).
//   - "Reconciliation Flag" — auto-alert when the internal ledger and
//     Stripe's records don't match (Finance-level).
// `type` is the tab dimension; `status` is a shared 4-stage lifecycle
// (Open → In Progress → Resolved/Rejected) so the three sub-areas don't
// each need their own bespoke status vocabulary.
// ----------------------------------------------------------------------

export const ISSUE_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Failed Payment', label: 'Failed Payment', color: 'warning' },
  { value: 'Refund', label: 'Refund', color: 'info' },
  { value: 'Reconciliation Flag', label: 'Reconciliation Flag', color: 'secondary' },
];

export const TYPE_COLOR = {
  'Failed Payment': 'warning',
  Refund: 'info',
  'Reconciliation Flag': 'secondary',
};

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Open', label: 'Open' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Resolved', label: 'Resolved' },
  { value: 'Rejected', label: 'Rejected' },
];

export const STATUS_COLOR = {
  Open: 'warning',
  'In Progress': 'info',
  Resolved: 'success',
  Rejected: 'error',
};

// Primary "move it forward" action per type, only offered while Open.
const PRIMARY_ACTION_BY_TYPE = {
  'Failed Payment': { label: 'Retry Payment', icon: 'solar:refresh-bold', color: 'info' },
  Refund: { label: 'Issue Refund (Stripe)', icon: 'solar:card-transfer-bold', color: 'success' },
  'Reconciliation Flag': { label: 'Investigate', icon: 'solar:magnifer-bold', color: 'info' },
};

// Reject/abandon action per type — Reconciliation Flags aren't rejected,
// only resolved once the mismatch is explained.
const REJECT_ACTION_BY_TYPE = {
  'Failed Payment': { label: 'Abandon', icon: 'solar:close-circle-bold', color: 'error' },
  Refund: { label: 'Reject Refund', icon: 'solar:close-circle-bold', color: 'error' },
  'Reconciliation Flag': null,
};

export function getPrimaryAction(row) {
  if (row.status !== 'Open') return null;
  return PRIMARY_ACTION_BY_TYPE[row.type] || null;
}

export function getRejectAction(row) {
  if (row.status !== 'Open') return null;
  return REJECT_ACTION_BY_TYPE[row.type] || null;
}

export function canMarkResolved(row) {
  return row.status === 'In Progress';
}

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Issue ID', width: 130 },
  { id: 'type', label: 'Type', minWidth: 150 },
  { id: 'transactionId', label: 'Transaction' },
  { id: 'userName', label: 'Contributor', minWidth: 140 },
  { id: 'groupName', label: 'Group', minWidth: 160 },
  { id: 'amount', label: 'Amount', align: 'right' },
  { id: 'reasonCode', label: 'Reason', minWidth: 180 },
  { id: 'status', label: 'Status' },
  { id: 'raisedAt', label: 'Raised' },
  { id: 'action', label: 'Actions', width: 160 },
];

// ----------------------------------------------------------------------

export const PAYMENT_ISSUE_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: ISSUE_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Issue ID, Transaction, or Contributor...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'status',
    label: 'Status',
    options: STATUS_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Raised From',
    endLabel: 'Raised To',
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = PAYMENT_ISSUE_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
