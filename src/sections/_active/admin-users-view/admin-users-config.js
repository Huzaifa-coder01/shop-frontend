import { format } from 'date-fns';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance/Notifications: dense off,
// sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;
export const ENABLE_SORTING = false;

// ----------------------------------------------------------------------
// Admin Users — internal staff who operate this dashboard (Super Admin,
// Compliance Officer, Finance/Reconciliation, Support Agent), distinct
// from the customer-facing "User Management" module. No invite flow and
// no 2FA yet — an admin is created directly with a temp password by
// whoever creates them.
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
// Matches the Audit Log timestamp style exactly: "02/07/2026, 8.42 p.m."
// (dot-separated am/pm, comma before the time, no leading zero on hour).
// ----------------------------------------------------------------------
export function formatAdminDateTime(date) {
  if (!date) return '—';
  const parsed = new Date(date);
  const datePart = format(parsed, 'dd/MM/yyyy');
  const timePart = format(parsed, 'h.mm aa').toLowerCase().replace('am', 'a.m.').replace('pm', 'p.m.');
  return `${datePart}, ${timePart}`;
}

// Tabs filter by Role (not Status, unlike other modules) per spec.
export const ROLE_OPTIONS = [
  { value: 'all', label: 'All Roles', color: 'default' },
  { value: 'Super Admin', label: 'Super Admin', color: 'info' },
  { value: 'Compliance Officer', label: 'Compliance Officer', color: 'warning' },
  { value: 'Finance / Reconciliation', label: 'Finance / Reconciliation', color: 'success' },
  { value: 'Support Agent', label: 'Support Agent', color: 'default' },
];

export const ROLE_COLOR = {
  'Super Admin': 'info',
  'Compliance Officer': 'warning',
  'Finance / Reconciliation': 'success',
  'Support Agent': 'secondary',
};

// Status lives as a toolbar select filter, not a tab.
export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Suspended', label: 'Suspended' },
  { value: 'Inactive', label: 'Inactive' },
];

export const STATUS_COLOR = {
  Active: 'success',
  Suspended: 'error',
  Inactive: 'default',
};

// ----------------------------------------------------------------------
// Mirrors the top-level items in navDataAdmin (nav-config-admin.js).
// Permissions are granted per top-level module only — not per sub-item
// (e.g. "Fees & Revenue" covers Fee Configuration/Revenue Reports/Payout
// as one unit, "Content" covers all its children as one unit).
// ----------------------------------------------------------------------
// export const MODULE_PERMISSION_OPTIONS = [
//   { value: 'Dashboard', label: 'Dashboard' },
//   { value: 'User Management', label: 'User Management' },
//   { value: 'Groups Management', label: 'Groups Management' },
//   { value: 'Transactions', label: 'Transactions' },
//   { value: 'Virtual Cards', label: 'Virtual Cards' },
//   { value: 'Funds', label: 'Funds' },
//   { value: 'Disputes & Fraud', label: 'Disputes & Fraud' },
//   { value: 'Payment Failures & Refunds', label: 'Payment Failures & Refunds' },
//   { value: 'Compliance & Risk', label: 'Compliance & Risk' },
//   { value: 'Notifications', label: 'Notifications' },
//   { value: 'Audit Log', label: 'Audit Log' },
//   { value: 'Admin Users', label: 'Admin Users' },
//   { value: 'Fees & Revenue', label: 'Fees & Revenue' },
//   { value: 'Content', label: 'Content' },
// ];

export const MODULE_PERMISSION_OPTIONS = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'user_management', label: 'User Management' },
  { value: 'groups_management', label: 'Groups Management' },
  { value: 'transactions', label: 'Transactions' },
  { value: 'virtual_cards', label: 'Virtual Cards' },
  { value: 'funds', label: 'Funds' },
  { value: 'disputes_fraud', label: 'Disputes & Fraud' },
  { value: 'payment_failures_refunds', label: 'Payment Failures & Refunds' },
  { value: 'compliance_risk', label: 'Compliance & Risk' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'audit_log', label: 'Audit Log' },
  { value: 'admin_users', label: 'Admin Users' },
  { value: 'fees_revenue', label: 'Fees & Revenue' },
  { value: 'content', label: 'Content' },
];

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Name', minWidth: 160 },
  { id: 'email', label: 'Email', minWidth: 200 },
  { id: 'role', label: 'Role' },
  { id: 'status', label: 'Status' },
  { id: 'permissions', label: 'Permissions', minWidth: 220 },
  { id: 'lastLogin', label: 'Last Login' },
  { id: 'createdAt', label: 'Created' },
  { id: 'action', label: 'Actions', width: 130 },
];

// ----------------------------------------------------------------------

export const ADMIN_USER_FILTER_FIELDS = [
  createFilterField.status({
    key: 'role',
    label: 'Role',
    options: ROLE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Name or Email...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'status',
    label: 'Status',
    options: STATUS_OPTIONS,
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = ADMIN_USER_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
