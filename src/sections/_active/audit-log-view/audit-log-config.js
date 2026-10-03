import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;
export const ENABLE_SORTING = false;

export const ACTOR_ROLE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Super Admin', label: 'Super Admin', color: 'primary' },
  { value: 'Support Agent', label: 'Support Agent', color: 'info' },
  { value: 'Finance / Reconciliation', label: 'Finance', color: 'success' },
  { value: 'Compliance Officer', label: 'Compliance', color: 'warning' },
  { value: 'System', label: 'System', color: 'default' },
];

export const ROLE_COLOR = {
  'Super Admin': 'primary',
  'Support Agent': 'info',
  'Finance / Reconciliation': 'success',
  'Compliance Officer': 'warning',
  System: 'default',
};

export const TARGET_TYPE_OPTIONS = [
  { value: 'all', label: 'All Target Types' },
  { value: 'User', label: 'User' },
  { value: 'Group', label: 'Group' },
  { value: 'Transaction', label: 'Transaction' },
  { value: 'Virtual Card', label: 'Virtual Card' },
  { value: 'Dispute', label: 'Dispute' },
  { value: 'Risk Flag', label: 'Risk Flag' },
  { value: 'Fee Configuration', label: 'Fee Configuration' },
  { value: 'Comms Template', label: 'Comms Template' },
  { value: 'Feature Flag', label: 'Feature Flag' },
];

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Log ID', width: 130 },
  { id: 'actor', label: 'Actor', minWidth: 160 },
  { id: 'actorRole', label: 'Role', minWidth: 140 },
  { id: 'actionType', label: 'Action', minWidth: 180 },
  { id: 'target', label: 'Target', minWidth: 180 },
  { id: 'timestamp', label: 'Timestamp' },
  { id: 'ipAddress', label: 'IP Address' },
  { id: 'action', label: 'Actions', width: 90 },
];

export const AUDIT_LOG_FILTER_FIELDS = [
  createFilterField.status({
    key: 'actorRole',
    label: 'Role',
    options: ACTOR_ROLE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Actor, Action, or Target...',
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'From',
    endLabel: 'To',
    size: 'small',
  }),
];

export const DEFAULT_FILTERS = AUDIT_LOG_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
