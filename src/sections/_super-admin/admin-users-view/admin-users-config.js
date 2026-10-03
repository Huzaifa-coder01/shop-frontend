import { format } from 'date-fns';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance/Notifications: dense off,
// sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = false;
export const ENABLE_SORTING = false;

// ----------------------------------------------------------------------
// Admins & Roles — internal staff who operate the New Insaf platform, distinct
// from customers, owners and drivers. Access is role-based: every admin
// has one role (a module × action permission matrix) plus optional
// per-admin overrides that grant or revoke single permissions.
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

export const fUsd = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value ?? 0);

// A limit of 0 means the admin cannot approve that action at all
export const formatLimit = (value) => (value > 0 ? fUsd(value) : 'No authority');

export const formatResponseTime = (minutes) => (minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`);

// ----------------------------------------------------------------------
// DEPARTMENTS
// ----------------------------------------------------------------------

export const DEPARTMENTS = [
  { value: 'finance', label: 'Finance', color: 'success', icon: 'solar:wallet-money-bold' },
  { value: 'support', label: 'Support', color: 'info', icon: 'solar:headphones-round-sound-bold' },
  { value: 'moderation', label: 'Moderation', color: 'warning', icon: 'solar:shield-check-bold' },
  { value: 'operations', label: 'Operations', color: 'secondary', icon: 'solar:settings-bold' },
];

export const DEPARTMENT_MAP = Object.fromEntries(DEPARTMENTS.map((department) => [department.value, department]));

export const DEPARTMENT_TAB_OPTIONS = [{ value: 'all', label: 'All Departments', color: 'default' }, ...DEPARTMENTS];

// ----------------------------------------------------------------------
// STATUS
// ----------------------------------------------------------------------
// "Expired" is never stored — it is derived from `accessExpiresAt`, so
// temporary access switches off on its own the moment it lapses.
// ----------------------------------------------------------------------

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Suspended', label: 'Suspended' },
  { value: 'Inactive', label: 'Deactivated' },
  { value: 'Expired', label: 'Access Expired' },
];

export const STATUS_COLOR = {
  Active: 'success',
  Suspended: 'error',
  Inactive: 'default',
  Expired: 'warning',
};

export const STATUS_LABEL = {
  Active: 'Active',
  Suspended: 'Suspended',
  Inactive: 'Deactivated',
  Expired: 'Access Expired',
};

export function isAccessExpired(admin, now = Date.now()) {
  return Boolean(admin?.accessExpiresAt) && new Date(admin.accessExpiresAt).getTime() <= now;
}

export function getEffectiveStatus(admin, now = Date.now()) {
  if (admin?.status === 'Active' && isAccessExpired(admin, now)) return 'Expired';
  return admin?.status;
}

// Kept for the legacy detail modal, which colours by role name
export const ROLE_COLOR = {
  'Super Admin': 'info',
};

// ----------------------------------------------------------------------
// PERMISSION MATRIX
// ----------------------------------------------------------------------
// A matrix is `{ [module]: [actions] }`. Modules mirror the sidebar;
// actions are the same five verbs for every module.
// ----------------------------------------------------------------------

export const PERMISSION_ACTIONS = [
  { value: 'view', label: 'View' },
  { value: 'create', label: 'Create' },
  { value: 'edit', label: 'Edit' },
  { value: 'delete', label: 'Delete' },
  { value: 'approve', label: 'Approve' },
];

export const PERMISSION_MODULES = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'customers', label: 'Customers' },
  { value: 'property_owners', label: 'Property Owners' },
  { value: 'drivers', label: 'Car Owners & Drivers' },
  { value: 'bookings', label: 'Bookings' },
  { value: 'payments', label: 'Payments & Escrow' },
  { value: 'refunds', label: 'Refunds' },
  { value: 'payouts', label: 'Payouts' },
  { value: 'commission', label: 'Commission & Fees' },
  { value: 'reviews_disputes', label: 'Reviews & Disputes' },
  { value: 'support', label: 'Support Tickets' },
  { value: 'content', label: 'Content' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'admin_users', label: 'Admins & Roles' },
  { value: 'audit_log', label: 'Audit Trail' },
];

export const MODULE_LABEL = Object.fromEntries(PERMISSION_MODULES.map((module) => [module.value, module.label]));

// Kept under its old name for existing imports
export const MODULE_PERMISSION_OPTIONS = PERMISSION_MODULES;

const ALL_ACTIONS = PERMISSION_ACTIONS.map((action) => action.value);

export const TOTAL_PERMISSIONS = PERMISSION_MODULES.length * ALL_ACTIONS.length;

// spec: { [module]: 'all' | [actions] }, with '*' as a fallback for every module
export function buildMatrix(spec = {}) {
  const matrix = {};

  PERMISSION_MODULES.forEach(({ value }) => {
    const rule = spec[value] ?? spec['*'];
    if (!rule) return;
    matrix[value] = rule === 'all' ? [...ALL_ACTIONS] : ALL_ACTIONS.filter((action) => rule.includes(action));
  });

  return matrix;
}

export function hasPermission(matrix, module, action) {
  return Boolean(matrix?.[module]?.includes(action));
}

export function setPermission(matrix, module, action, granted) {
  const current = matrix?.[module] || [];
  const next = granted ? ALL_ACTIONS.filter((item) => item === action || current.includes(item)) : current.filter((item) => item !== action);

  return { ...matrix, [module]: next };
}

export function countPermissions(matrix) {
  return Object.values(matrix || {}).reduce((sum, actions) => sum + actions.length, 0);
}

// overrides: { 'refunds.approve': true, 'payouts.approve': false } — true grants, false revokes
export const permissionKey = (module, action) => `${module}.${action}`;

export function getEffectivePermissions(roleMatrix, overrides = {}) {
  return Object.entries(overrides).reduce((matrix, [key, granted]) => {
    const [module, action] = key.split('.');
    return setPermission(matrix, module, action, granted);
  }, roleMatrix || {});
}

// ----------------------------------------------------------------------
// MAKER–CHECKER
// ----------------------------------------------------------------------

export const describeLimitChange = (from, to) =>
  [to.refund !== from.refund && `refunds ${fUsd(from.refund)} → ${fUsd(to.refund)}`, to.payout !== from.payout && `payouts ${fUsd(from.payout)} → ${fUsd(to.payout)}`]
    .filter(Boolean)
    .join(', ');

// Splits an edit into what applies now and what needs a checker: limit
// decreases apply at once, increases and deactivation become requests.
export function planAdminUpdate(currentUser, data) {
  const current = currentUser.approvalLimits;
  const requested = data.approvalLimits;
  const isRaise = requested.refund > current.refund || requested.payout > current.payout;
  const wantsDeactivation = data.status === 'Inactive' && currentUser.status !== 'Inactive';
  const nextStatus = wantsDeactivation ? currentUser.status : data.status;

  return {
    patch: {
      ...data,
      status: nextStatus,
      approvalLimits: { refund: Math.min(requested.refund, current.refund), payout: Math.min(requested.payout, current.payout) },
      // Anyone not active is signed out immediately
      sessions: nextStatus === 'Active' ? currentUser.sessions : [],
    },
    severity: data.roleId !== currentUser.roleId || nextStatus !== currentUser.status ? 'High' : 'Medium',
    requests: [
      isRaise && {
        type: 'Limit change',
        target: `${currentUser.name} · ${describeLimitChange(current, requested)}`,
        reason: 'Requested from the administrator edit form.',
        effect: { adminId: currentUser.id, patch: { approvalLimits: requested } },
      },
      wantsDeactivation && {
        type: 'Deactivation',
        target: currentUser.name,
        reason: 'Requested from the administrator edit form.',
        effect: { adminId: currentUser.id, patch: { status: 'Inactive', sessions: [] } },
      },
    ].filter(Boolean),
  };
}

export const MAKER_CHECKER_RULES = [
  'Refunds and payouts above the maker’s approval limit',
  'Raising any administrator’s approval limits',
  'Deactivating an administrator account',
  'Changing a commission rate',
];

export const APPROVAL_STATUS_COLOR = {
  Pending: 'warning',
  Approved: 'success',
  Rejected: 'error',
};

export const APPROVAL_TYPE_ICON = {
  Refund: 'solar:restart-bold',
  Payout: 'solar:hand-money-bold',
  'Limit change': 'solar:tuning-2-bold',
  Deactivation: 'solar:user-block-bold',
  'Commission change': 'solar:sale-bold',
};

// ----------------------------------------------------------------------
// ACTIVITY & AUDIT
// ----------------------------------------------------------------------

export const ACTIVITY_TYPE_ICON = {
  login: 'solar:login-2-bold',
  logout: 'solar:logout-2-bold',
  view: 'solar:eye-bold',
  action: 'solar:pen-bold',
  approval: 'solar:check-circle-bold',
  security: 'solar:shield-warning-bold',
};

export const SEVERITY_OPTIONS = [
  { value: 'all', label: 'All Severities', color: 'default' },
  { value: 'Critical', label: 'Critical', color: 'error' },
  { value: 'High', label: 'High', color: 'warning' },
  { value: 'Medium', label: 'Medium', color: 'info' },
  { value: 'Low', label: 'Low', color: 'default' },
];

export const SEVERITY_COLOR = {
  Critical: 'error',
  High: 'warning',
  Medium: 'info',
  Low: 'default',
};

// ----------------------------------------------------------------------
// Period-over-period change for the KPI cards. Returns undefined when
// there is nothing to compare against, so the card omits its trend chip
// rather than showing a made-up movement.
// ----------------------------------------------------------------------

export function trend(current, previous) {
  if (previous == null) return undefined;
  if (previous === 0) return current > 0 ? 100 : undefined;

  return Number((((current - previous) / previous) * 100).toFixed(1));
}

// ----------------------------------------------------------------------
// ADMINS TABLE
// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', width: 60 },
  { id: 'name', label: 'Administrator', minWidth: 240 },
  { id: 'department', label: 'Department' },
  { id: 'role', label: 'Role', minWidth: 160 },
  { id: 'status', label: 'Status', minWidth: 150 },
  { id: 'limits', label: 'Approval Limits', minWidth: 170 },
  { id: 'lastActive', label: 'Last Active', minWidth: 130 },
  { id: 'action', label: 'Actions', width: 200 },
];

// Role options are filled in from the live roles list by the view
export const ADMIN_USER_FILTER_FIELDS = [
  createFilterField.status({
    key: 'department',
    label: 'Department',
    options: DEPARTMENT_TAB_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by name or email...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'role',
    label: 'Role',
    options: [],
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

// ----------------------------------------------------------------------
// AUDIT TRAIL FILTERS
// ----------------------------------------------------------------------
// Admin options are filled in by the view.
// ----------------------------------------------------------------------

export const AUDIT_FILTER_FIELDS = [
  createFilterField.search({
    placeholder: 'Search administrator, action or target...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'admin',
    label: 'Administrator',
    options: [],
    size: 'small',
  }),

  createFilterField.select({
    key: 'module',
    label: 'Module',
    options: [{ value: 'all', label: 'All Modules' }, ...PERMISSION_MODULES],
    size: 'small',
  }),

  createFilterField.select({
    key: 'severity',
    label: 'Severity',
    options: SEVERITY_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
  }),
];

export const DEFAULT_AUDIT_FILTERS = AUDIT_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
