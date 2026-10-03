import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Integrations/Payouts/Reconciliation: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Feature Flags is one register of everything that can be changed without
// shipping a release: the flags themselves, kill switches, branding,
// localisation, legal documents, platform controls and the standards the
// platform enforces. Each row is one switch or setting; the type tabs
// group them and the detail modal holds the specifics and the actions.
// ----------------------------------------------------------------------

export const SETTING_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Feature Flag', label: 'Feature Flags', color: 'primary' },
  { value: 'Branding', label: 'Branding', color: 'secondary' },
  { value: 'Localization', label: 'Localization', color: 'info' },
  { value: 'Legal', label: 'Legal', color: 'warning' },
  { value: 'Platform', label: 'Platform', color: 'error' },
  { value: 'Standards', label: 'Standards', color: 'success' },
];

export const TYPE_COLOR = Object.fromEntries(SETTING_TYPE_OPTIONS.map((option) => [option.value, option.color]));

export const TYPE_ICON = {
  'Feature Flag': 'solar:flag-bold',
  Branding: 'solar:palette-bold',
  Localization: 'solar:global-bold',
  Legal: 'solar:document-text-bold',
  Platform: 'solar:settings-bold',
  Standards: 'solar:shield-check-bold',
};

// ----------------------------------------------------------------------
// Every type reports its own status wording, so severity is what drives
// the colour and the state filter.
// ----------------------------------------------------------------------

export const SEVERITY_COLOR = { live: 'success', staged: 'info', attention: 'warning', critical: 'error', off: 'default' };

export const STATE_OPTIONS = [
  { value: 'all', label: 'All States' },
  { value: 'live', label: 'Live' },
  { value: 'staged', label: 'Staged rollout' },
  { value: 'attention', label: 'Needs attention' },
  { value: 'critical', label: 'Killed / blocking' },
  { value: 'off', label: 'Off' },
];

// ----------------------------------------------------------------------
// ACTIONS — one obvious next step per row. Anything more involved is
// edited from the detail modal.
// ----------------------------------------------------------------------

export const ACTION_META = {
  enable: { label: 'Turn On', icon: 'solar:play-bold', color: 'success', tooltip: 'Turn this on' },
  disable: { label: 'Turn Off', icon: 'solar:pause-bold', color: 'warning', tooltip: 'Turn this off' },
  kill: { label: 'Kill', icon: 'solar:danger-triangle-bold', color: 'error', tooltip: 'Stop this immediately' },
  restore: { label: 'Restore', icon: 'solar:restart-bold', color: 'success', tooltip: 'Bring this back online' },
  publish: { label: 'Publish', icon: 'solar:upload-bold', color: 'info', tooltip: 'Publish this version' },
};

// ----------------------------------------------------------------------
// ROLLOUT — a staged flag is one that is on for some users but not all
// ----------------------------------------------------------------------

export const isStaged = (item) => item.rollout != null && item.rollout > 0 && item.rollout < 100;

export const rolloutLabel = (item) => {
  if (item.rollout == null) return null;
  if (item.rollout === 0) return 'No users';
  if (item.rollout === 100) return 'All users';
  return `${item.rollout}% of users`;
};

export const rolloutColor = (rollout) => (rollout === 100 ? 'success' : rollout === 0 ? 'inherit' : 'info');

// A kill switch is armed when the thing it guards is running
export const isKillSwitch = (item) => item.action === 'kill' || item.action === 'restore';

// ----------------------------------------------------------------------
// FORMATTERS
// ----------------------------------------------------------------------

export const fPct = (value) => `${value ?? 0}%`;

export const fList = (values, max = 3) => {
  if (!values?.length) return '—';
  if (values.length <= max) return values.join(', ');
  return `${values.slice(0, max).join(', ')} +${values.length - max} more`;
};

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Setting', minWidth: 280 },
  { id: 'type', label: 'Type', minWidth: 170 },
  { id: 'scope', label: 'Scope', minWidth: 130 },
  { id: 'value', label: 'Current Value', minWidth: 220 },
  { id: 'status', label: 'State', minWidth: 140 },
  { id: 'version', label: 'Version', minWidth: 100 },
  { id: 'updatedAt', label: 'Last Changed', minWidth: 150 },
  { id: 'action', label: 'Actions', width: 120 },
];

// ----------------------------------------------------------------------

export const FEATURE_FLAG_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: SETTING_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by setting, scope, or owner...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'state',
    label: 'State',
    options: STATE_OPTIONS,
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = FEATURE_FLAG_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
