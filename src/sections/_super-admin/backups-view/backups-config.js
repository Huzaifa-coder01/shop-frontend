import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Integrations/Feature Flags/Reconciliation: dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Backups is one register of everything that protects or moves platform
// data: the backup schedules and the copies they produce, exports,
// retention policy, disaster recovery, bulk migration and environment
// clones. Each row is one job or policy; the type tabs group them and
// the detail modal holds the specifics and the actions.
// ----------------------------------------------------------------------

export const BACKUP_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Backup', label: 'Backups', color: 'primary' },
  { value: 'Export', label: 'Exports', color: 'info' },
  { value: 'Policy', label: 'Retention', color: 'secondary' },
  { value: 'Recovery', label: 'Recovery', color: 'error' },
  { value: 'Migration', label: 'Migration', color: 'warning' },
  { value: 'Environment', label: 'Environments', color: 'success' },
];

export const TYPE_COLOR = Object.fromEntries(BACKUP_TYPE_OPTIONS.map((option) => [option.value, option.color]));

export const TYPE_ICON = {
  Backup: 'solar:database-bold',
  Export: 'solar:export-bold',
  Policy: 'solar:clock-circle-bold',
  Recovery: 'solar:shield-check-bold',
  Migration: 'solar:import-bold',
  Environment: 'solar:copy-bold',
};

// ----------------------------------------------------------------------
// Every type reports its own status wording, so severity is what drives
// the colour and the state filter.
// ----------------------------------------------------------------------

export const SEVERITY_COLOR = { live: 'success', running: 'info', attention: 'warning', critical: 'error', off: 'default' };

export const STATE_OPTIONS = [
  { value: 'all', label: 'All States' },
  { value: 'live', label: 'Healthy' },
  { value: 'running', label: 'Running' },
  { value: 'attention', label: 'Due / overdue' },
  { value: 'critical', label: 'Failed' },
  { value: 'off', label: 'Disabled' },
];

// ----------------------------------------------------------------------
// ACTIONS — one obvious next step per row.
// ----------------------------------------------------------------------

export const ACTION_META = {
  run: { label: 'Run Now', icon: 'solar:play-bold', color: 'success', tooltip: 'Run this now' },
  restore: { label: 'Restore', icon: 'solar:restart-bold', color: 'warning', tooltip: 'Restore from this copy' },
  generate: { label: 'Generate', icon: 'solar:download-bold', color: 'info', tooltip: 'Generate a fresh export' },
  test: { label: 'Run Test', icon: 'solar:shield-check-bold', color: 'info', tooltip: 'Run a recovery drill' },
  clone: { label: 'Clone', icon: 'solar:copy-bold', color: 'success', tooltip: 'Refresh this environment from production' },
};

// ----------------------------------------------------------------------
// FRESHNESS — a schedule that has not run inside its own interval is
// overdue, which is the thing most worth surfacing on this screen.
// ----------------------------------------------------------------------

export const CADENCE_HOURS = { Hourly: 1, Daily: 24, Weekly: 24 * 7, Monthly: 24 * 30 };

export function getHoursSince(iso, now = Date.now()) {
  if (!iso) return null;
  return (now - new Date(iso).getTime()) / (60 * 60 * 1000);
}

export function isOverdue(item, now = Date.now()) {
  if (!item?.cadence || !item.enabled) return false;

  const budget = CADENCE_HOURS[item.cadence];
  const since = getHoursSince(item.lastRunAt, now);

  // A schedule gets a little over its own interval before it is flagged
  return budget != null && since != null && since > budget * 1.5;
}

// A recovery drill older than this is stale, however well it went
export const DRILL_STALE_DAYS = 90;

export function getDaysSince(iso, now = Date.now()) {
  if (!iso) return null;
  return Math.floor((now - new Date(iso).getTime()) / (24 * 60 * 60 * 1000));
}

// ----------------------------------------------------------------------
// FORMATTERS
// ----------------------------------------------------------------------

export const fCount = (value) => new Intl.NumberFormat('en-US').format(value ?? 0);

export const fGb = (value) => {
  if (value == null) return '—';
  return value >= 1024 ? `${(value / 1024).toFixed(2)} TB` : `${Number(value).toFixed(1)} GB`;
};

export const fDuration = (minutes) => {
  if (minutes == null) return '—';
  if (minutes < 60) return `${Math.round(minutes)}m`;
  return `${(minutes / 60).toFixed(1)}h`;
};

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Job / Policy', minWidth: 280 },
  { id: 'type', label: 'Type', minWidth: 150 },
  { id: 'scope', label: 'Covers', minWidth: 160 },
  { id: 'size', label: 'Size', align: 'right', minWidth: 110 },
  { id: 'cadence', label: 'Schedule', minWidth: 140 },
  { id: 'status', label: 'State', minWidth: 140 },
  { id: 'lastRunAt', label: 'Last Run', minWidth: 150 },
  { id: 'action', label: 'Actions', width: 120 },
];

// ----------------------------------------------------------------------

export const BACKUP_FILTER_FIELDS = [
  createFilterField.status({
    key: 'type',
    label: 'Type',
    options: BACKUP_TYPE_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by job, scope, or owner...',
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
export const DEFAULT_FILTERS = BACKUP_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
