import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Payouts/Reconciliation/Disputes: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Integrations is one register of everything the platform connects to or
// hands a key to. Each row is a single integration; the type tabs carry
// the module's one meaningful dimension (what kind of thing it is) and
// the detail modal holds the per-type specifics and actions.
//
// Gateways, credentials, webhooks and rate limits are the same records
// Commission Master and System Health already track — this is a second
// view over them, not a second copy, so a rotation here is the rotation
// those modules report.
// ----------------------------------------------------------------------

export const INTEGRATION_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Gateway', label: 'Gateways', color: 'primary' },
  { value: 'Credential', label: 'Credentials', color: 'info' },
  { value: 'Webhook', label: 'Webhooks', color: 'secondary' },
  { value: 'Rate Limit', label: 'Rate Limits', color: 'warning' },
  { value: 'API Client', label: 'API Clients', color: 'success' },
  { value: 'Encryption Key', label: 'Encryption Keys', color: 'error' },
];

export const TYPE_COLOR = Object.fromEntries(INTEGRATION_TYPE_OPTIONS.map((option) => [option.value, option.color]));

export const TYPE_ICON = {
  Gateway: 'solar:card-transfer-bold',
  Credential: 'solar:key-bold',
  Webhook: 'solar:transmission-bold',
  'Rate Limit': 'solar:speedometer-max-bold',
  'API Client': 'solar:programming-bold',
  'Encryption Key': 'solar:lock-password-bold',
};

// ----------------------------------------------------------------------
// Every type reports its own status wording, so severity is what the
// colour and the health filter are driven from.
// ----------------------------------------------------------------------

export const SEVERITY_COLOR = { healthy: 'success', attention: 'warning', critical: 'error', disabled: 'default' };

export const HEALTH_OPTIONS = [
  { value: 'all', label: 'All Health' },
  { value: 'healthy', label: 'Healthy' },
  { value: 'attention', label: 'Needs attention' },
  { value: 'critical', label: 'Critical' },
  { value: 'disabled', label: 'Disabled' },
];

// ----------------------------------------------------------------------
// ACTIONS — what a row offers beyond "view". One per type, because an
// integration only ever has one obvious next step.
// ----------------------------------------------------------------------

export const ACTION_META = {
  rotate: { label: 'Rotate', icon: 'solar:refresh-bold', color: 'warning', tooltip: 'Issue a new key' },
  replay: { label: 'Replay', icon: 'solar:restart-bold', color: 'info', tooltip: 'Resend the failed deliveries' },
  suspend: { label: 'Suspend', icon: 'solar:pause-bold', color: 'warning', tooltip: 'Suspend this client' },
  restore: { label: 'Restore', icon: 'solar:play-bold', color: 'success', tooltip: 'Restore this client' },
};

// ----------------------------------------------------------------------
// FORMATTERS & HELPERS
// ----------------------------------------------------------------------

export const fCount = (value) => new Intl.NumberFormat('en-US').format(value ?? 0);

export const fPct = (value) => `${value ?? 0}%`;

export function getDaysSince(iso, now = Date.now()) {
  if (!iso) return null;
  return Math.floor((now - new Date(iso).getTime()) / (24 * 60 * 60 * 1000));
}

// How far through its rotation window a key is, for the age bar
export function getAgePct(rotatedAt, rotationDays, now = Date.now()) {
  const age = getDaysSince(rotatedAt, now);
  if (age == null || !rotationDays) return null;
  return Math.min(100, Math.round((age / rotationDays) * 100));
}

export const ageColor = (pct) => (pct == null ? 'inherit' : pct >= 100 ? 'error' : pct >= 80 ? 'warning' : 'success');

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Integration', minWidth: 260 },
  { id: 'type', label: 'Type', minWidth: 160 },
  { id: 'provider', label: 'Provider', minWidth: 150 },
  { id: 'owner', label: 'Owner', minWidth: 130 },
  { id: 'keyAge', label: 'Key Age', align: 'right', minWidth: 170 },
  { id: 'status', label: 'Status', minWidth: 140 },
  { id: 'lastActivityAt', label: 'Last Activity', minWidth: 140 },
  { id: 'action', label: 'Actions', width: 120 },
];

// ----------------------------------------------------------------------

export const INTEGRATION_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: INTEGRATION_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by name, provider, or owner...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'health',
    label: 'Health',
    options: HEALTH_OPTIONS,
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = INTEGRATION_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
