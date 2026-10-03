import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;
export const ENABLE_SORTING = false;

export const FLAG_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'New', label: 'New', color: 'warning' },
  { value: 'Reviewing', label: 'Reviewing', color: 'info' },
  { value: 'Cleared', label: 'Cleared', color: 'success' },
  { value: 'Escalated', label: 'Escalated', color: 'error' },
  { value: 'Suspended', label: 'Suspended', color: 'error' },
];

export const STATUS_COLOR = {
  New: 'warning',
  Reviewing: 'info',
  Cleared: 'success',
  Escalated: 'error',
  Suspended: 'error',
};

export const ENTITY_TYPE_OPTIONS = [
  { value: 'all', label: 'All Entities' },
  { value: 'User', label: 'User' },
  { value: 'Group', label: 'Group' },
];

export const FLAG_TYPE_OPTIONS = [
  { value: 'all', label: 'All Flag Types' },
  { value: 'High Velocity', label: 'High Velocity' },
  { value: 'Unusual Amount', label: 'Unusual Amount' },
  { value: 'New Device High Value', label: 'New Device High Value' },
  { value: 'Multiple Failed KYC', label: 'Multiple Failed KYC' },
  { value: 'Rapid Card Spend', label: 'Rapid Card Spend' },
];

export function getRiskScoreColor(score) {
  if (score >= 75) return 'error';
  if (score >= 40) return 'warning';
  return 'info';
}

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Flag ID', width: 130 },
  { id: 'entityName', label: 'Entity', minWidth: 160 },
  { id: 'entityType', label: 'Entity Type' },
  { id: 'flagType', label: 'Flag Type', minWidth: 180 },
  { id: 'relatedTransactionId', label: 'Related Txn' },
  { id: 'triggeredAt', label: 'Triggered' },
  { id: 'status', label: 'Status' },
  { id: 'reviewedBy', label: 'Reviewed By' },
  { id: 'action', label: 'Actions', width: 140 },
];

export const RISK_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: FLAG_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Flag ID, User, or Group...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'entityType',
    label: 'Entity Type',
    options: ENTITY_TYPE_OPTIONS,
    size: 'small',
  }),

  createFilterField.select({
    key: 'flagType',
    label: 'Flag Type',
    options: FLAG_TYPE_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Triggered From',
    endLabel: 'Triggered To',
    size: 'small',
  }),
];

export const DEFAULT_FILTERS = RISK_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
