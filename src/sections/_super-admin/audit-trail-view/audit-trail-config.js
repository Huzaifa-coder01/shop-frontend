import { AUDIT_FILTER_FIELDS, DEFAULT_AUDIT_FILTERS, MODULE_LABEL } from '../admin-users-view/admin-users-config';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false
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
  { value: 'Finance Manager', label: 'Finance Manager', color: 'success' },
  { value: 'Finance Analyst', label: 'Finance Analyst', color: 'success' },
  { value: 'Support Lead', label: 'Support Lead', color: 'info' },
  { value: 'Support Agent', label: 'Support Agent', color: 'info' },
  { value: 'Content Moderator', label: 'Content Moderator', color: 'warning' },
  { value: 'Operations Manager', label: 'Operations Manager', color: 'secondary' },
  { value: 'System', label: 'System', color: 'default' },
];

export const ROLE_COLOR = {
  'Super Admin': 'primary',
  'Finance Manager': 'success',
  'Finance Analyst': 'success',
  'Support Lead': 'info',
  'Support Agent': 'info',
  'Content Moderator': 'warning',
  'Operations Manager': 'secondary',
  System: 'default',
};

export const TARGET_TYPE_OPTIONS = [{ value: 'all', label: 'All Target Types' }, ...Object.entries(MODULE_LABEL).map(([value, label]) => ({ value: label, label }))];

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'timestamp', label: 'Time', minWidth: 170 },
  { id: 'actor', label: 'Administrator', minWidth: 180 },
  { id: 'action', label: 'Action', minWidth: 200 },
  { id: 'module', label: 'Module', minWidth: 130 },
  { id: 'target', label: 'Target', minWidth: 220 },
  { id: 'severity', label: 'Severity' },
  { id: 'ip', label: 'IP Address' },
];

// ----------------------------------------------------------------------

export const AUDIT_LOG_FILTER_FIELDS = [...AUDIT_FILTER_FIELDS];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = DEFAULT_AUDIT_FILTERS;
