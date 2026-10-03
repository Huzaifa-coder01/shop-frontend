import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Per the SRS glossary: "Audit Log – An immutable record of every admin
// action taken on the platform, including actor, action type, target, and
// timestamp." There is no create/edit/delete here on purpose — this view
// is a read-only history, so rows only ever expose a "View Details"
// action. The role tabs stand in for the module's one meaningful
// dimension (who did it) instead of a workflow status.
// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------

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

  // createFilterField.select({
  //   key: 'targetType',
  //   label: 'Target Type',
  //   options: TARGET_TYPE_OPTIONS,
  //   size: 'small',
  // }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'From',
    endLabel: 'To',
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = AUDIT_LOG_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
