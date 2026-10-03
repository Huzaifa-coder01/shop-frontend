// ----------------------------------------------------------------------
// System Health — the platform's operational console: live service
// status, uptime and latency, errors, queues, cache, rate limits,
// credentials, webhooks, push, storage, releases and maintenance.
// ----------------------------------------------------------------------

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;

// ----------------------------------------------------------------------
// FORMATTERS
// ----------------------------------------------------------------------

export const fMs = (value) => (value >= 1000 ? `${(value / 1000).toFixed(2)}s` : `${Math.round(value ?? 0)}ms`);

export const fPct = (value) => `${value ?? 0}%`;

export const fUptime = (value) => `${Number(value ?? 0).toFixed(2)}%`;

export const fGb = (value) => (value >= 1024 ? `${(value / 1024).toFixed(2)} TB` : `${Number(value ?? 0).toFixed(1)} GB`);

export const fCount = (value) => new Intl.NumberFormat('en-US').format(value ?? 0);

export const fDuration = (seconds) => {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`;
  return `${(seconds / 3600).toFixed(1)}h`;
};

// ----------------------------------------------------------------------
// SERVICE STATUS
// ----------------------------------------------------------------------

export const SERVICE_STATUS = [
  { value: 'Operational', label: 'Operational', color: 'success', icon: 'solar:check-circle-bold', weight: 0 },
  { value: 'Maintenance', label: 'Maintenance', color: 'info', icon: 'solar:settings-bold', weight: 1 },
  { value: 'Degraded', label: 'Degraded', color: 'warning', icon: 'solar:danger-triangle-bold', weight: 2 },
  { value: 'Down', label: 'Down', color: 'error', icon: 'solar:close-circle-bold', weight: 3 },
];

export const SERVICE_STATUS_MAP = Object.fromEntries(SERVICE_STATUS.map((status) => [status.value, status]));

export const SERVICE_GROUPS = [
  { value: 'api', label: 'API', icon: 'solar:programming-bold' },
  { value: 'database', label: 'Database', icon: 'solar:database-bold' },
  { value: 'queue', label: 'Queue', icon: 'solar:layers-bold' },
  { value: 'storage', label: 'Storage', icon: 'solar:cloud-storage-bold' },
  { value: 'push', label: 'Push', icon: 'solar:bell-bing-bold' },
];

export const SERVICE_GROUP_MAP = Object.fromEntries(SERVICE_GROUPS.map((group) => [group.value, group]));

// The platform is only as healthy as its worst service
export function getOverallStatus(services = []) {
  if (!services.length) return 'Operational';

  return services.reduce((worst, service) => {
    const current = SERVICE_STATUS_MAP[service.status]?.weight ?? 0;
    const worstWeight = SERVICE_STATUS_MAP[worst]?.weight ?? 0;

    return current > worstWeight ? service.status : worst;
  }, 'Operational');
}

export function getGroupStatus(services, group) {
  return getOverallStatus(services.filter((service) => service.group === group));
}

// ----------------------------------------------------------------------
// SERVICE LEVEL OBJECTIVES
// ----------------------------------------------------------------------

export const SLO = { uptime: 99.9, p95Ms: 400, errorRatePct: 1 };

export const meetsUptimeSlo = (service) => (service?.uptime30d ?? 0) >= SLO.uptime;
export const meetsLatencySlo = (service) => (service?.p95Ms ?? 0) <= SLO.p95Ms;

// How much downtime a month of that uptime actually allows, in minutes
export const downtimeMinutes = (uptimePct) => Math.round(((100 - (uptimePct ?? 100)) / 100) * 30 * 24 * 60);

// ----------------------------------------------------------------------
// ALERTS
// ----------------------------------------------------------------------

export const ALERT_METRICS = [
  { value: 'uptime', label: 'Uptime', unit: '%', comparison: 'below' },
  { value: 'p95', label: 'Response time (p95)', unit: 'ms', comparison: 'above' },
  { value: 'error_rate', label: 'Error rate', unit: '%', comparison: 'above' },
  { value: 'queue_depth', label: 'Queue depth', unit: 'jobs', comparison: 'above' },
  { value: 'storage', label: 'Storage used', unit: '%', comparison: 'above' },
];

export const ALERT_METRIC_MAP = Object.fromEntries(ALERT_METRICS.map((metric) => [metric.value, metric]));

export const ALERT_STATUS_COLOR = { Firing: 'error', Acknowledged: 'warning', Resolved: 'success' };

export const ALERT_CHANNELS = [
  { value: 'email', label: 'Email', icon: 'solar:letter-bold' },
  { value: 'slack', label: 'Slack', icon: 'solar:chat-round-dots-bold' },
  { value: 'sms', label: 'SMS', icon: 'solar:smartphone-bold' },
  { value: 'pager', label: 'On-call pager', icon: 'solar:bell-bing-bold' },
];

// A rule breaches when the measured value crosses its threshold in the
// direction that matters for that metric.
export function isBreaching(rule, value) {
  if (value == null) return false;
  return ALERT_METRIC_MAP[rule.metric]?.comparison === 'below' ? value < rule.threshold : value > rule.threshold;
}

// ----------------------------------------------------------------------
// ERRORS
// ----------------------------------------------------------------------

export const ERROR_SEVERITIES = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Fatal', label: 'Fatal', color: 'error' },
  { value: 'Error', label: 'Error', color: 'error' },
  { value: 'Warning', label: 'Warning', color: 'warning' },
  { value: 'Info', label: 'Info', color: 'info' },
];

export const SEVERITY_COLOR = { Fatal: 'error', Error: 'error', Warning: 'warning', Info: 'info' };

// ----------------------------------------------------------------------
// QUEUES & JOBS
// ----------------------------------------------------------------------

export const QUEUE_STATUS_COLOR = { Healthy: 'success', Backlogged: 'warning', Stalled: 'error', Paused: 'default' };

export const JOB_STATUS_COLOR = { Failed: 'error', Retrying: 'warning', Succeeded: 'success', Queued: 'info' };

// A queue is backlogged when work is arriving faster than it drains
export function getQueueStatus(queue) {
  if (queue.paused) return 'Paused';
  if (queue.oldestJobAgeSec > 900) return 'Stalled';
  if (queue.depth > queue.throughputPerMin * 5) return 'Backlogged';
  return 'Healthy';
}

// Roughly how long the current backlog takes to clear
export function getDrainEstimate(queue) {
  if (!queue.throughputPerMin) return null;
  return Math.round((queue.depth / queue.throughputPerMin) * 60);
}

export const canRetry = (job) => job.status === 'Failed' && job.attempts < job.maxAttempts;

// ----------------------------------------------------------------------
// CACHE
// ----------------------------------------------------------------------

export const CACHE_HIT_RATE_FLOOR = 85;

export const getMemoryPct = (store) => (store?.memoryLimitMb ? Math.round((store.memoryUsedMb / store.memoryLimitMb) * 100) : 0);

// ----------------------------------------------------------------------
// RATE LIMITS
// ----------------------------------------------------------------------

export const RATE_LIMIT_SCOPES = [
  { value: 'endpoint', label: 'Endpoint', icon: 'solar:programming-bold', color: 'info' },
  { value: 'client', label: 'Client', icon: 'solar:user-bold', color: 'secondary' },
];

export const RATE_LIMIT_WINDOWS = [
  { value: 'second', label: 'per second' },
  { value: 'minute', label: 'per minute' },
  { value: 'hour', label: 'per hour' },
  { value: 'day', label: 'per day' },
];

export const RATE_WINDOW_LABEL = Object.fromEntries(RATE_LIMIT_WINDOWS.map((window) => [window.value, window.label]));

// ----------------------------------------------------------------------
// CREDENTIALS
// ----------------------------------------------------------------------

export const CREDENTIAL_STATUS_COLOR = { Active: 'success', 'Rotation due': 'warning', Expired: 'error', Revoked: 'default' };

export const CREDENTIAL_WARNING_DAYS = 14;

export function getCredentialAgeDays(credential, now = Date.now()) {
  if (!credential?.rotatedAt) return null;
  return Math.floor((now - new Date(credential.rotatedAt).getTime()) / (24 * 60 * 60 * 1000));
}

export function getCredentialStatus(credential, now = Date.now()) {
  if (credential.revoked) return 'Revoked';

  if (credential.expiresAt && new Date(credential.expiresAt).getTime() <= now) return 'Expired';

  const age = getCredentialAgeDays(credential, now);
  if (age != null && age >= (credential.rotationDays ?? 90)) return 'Rotation due';

  return 'Active';
}

// ----------------------------------------------------------------------
// WEBHOOKS
// ----------------------------------------------------------------------

export const DELIVERY_STATUS_COLOR = { Delivered: 'success', Failed: 'error', Pending: 'warning', Replayed: 'info' };

export const isReplayable = (delivery) => delivery.status === 'Failed' || delivery.status === 'Pending';

// ----------------------------------------------------------------------
// STORAGE
// ----------------------------------------------------------------------

export const STORAGE_WARNING_PCT = 80;

export const getUsagePct = (bucket) => (bucket?.quotaGb ? Math.round((bucket.usedGb / bucket.quotaGb) * 100) : 0);

export const getUsageColor = (pct) => (pct >= 90 ? 'error' : pct >= STORAGE_WARNING_PCT ? 'warning' : 'success');

// ----------------------------------------------------------------------
// RELEASES
// ----------------------------------------------------------------------

export const RELEASE_CHANNEL_COLOR = { Production: 'success', Beta: 'info', Rollback: 'error' };

export const CRASH_FREE_FLOOR = 99;

// ----------------------------------------------------------------------
// MAINTENANCE
// ----------------------------------------------------------------------

export const MAINTENANCE_STATUS_COLOR = { Scheduled: 'info', 'In progress': 'warning', Completed: 'success', Cancelled: 'default' };

// Status follows the window, so a maintenance slot opens and closes itself
export function getMaintenanceStatus(window, now = Date.now()) {
  if (window.cancelled) return 'Cancelled';

  const start = new Date(window.startsAt).getTime();
  const end = new Date(window.endsAt).getTime();

  if (now < start) return 'Scheduled';
  if (now > end) return 'Completed';

  return 'In progress';
}

export const NOTICE_CHANNELS = [
  { value: 'in_app', label: 'In-app banner' },
  { value: 'email', label: 'Email' },
  { value: 'push', label: 'Push notification' },
  { value: 'status_page', label: 'Status page' },
];

// ----------------------------------------------------------------------
// 10. LOGIN ANOMALIES
// ----------------------------------------------------------------------

export const ANOMALY_SEVERITY_COLOR = { Critical: 'error', Warning: 'warning', Info: 'info' };

export const ANOMALY_STATUS_COLOR = { Open: 'error', Contained: 'warning', 'Confirmed safe': 'success' };

export const ANOMALY_TYPE_ICON = {
  'Impossible travel': 'solar:map-point-bold',
  'New device': 'solar:smartphone-bold',
  'Credential stuffing': 'solar:shield-warning-bold',
};

// No one travels faster than a passenger jet, so anything above this is
// two people using one account rather than one person moving.
export const MAX_PLAUSIBLE_KPH = 900;

export const isImpossibleTravel = (anomaly) => (anomaly?.impliedSpeedKph ?? 0) > MAX_PLAUSIBLE_KPH;

// ----------------------------------------------------------------------
// 11. INCIDENTS
// ----------------------------------------------------------------------

export const INCIDENT_SEVERITY_COLOR = { SEV1: 'error', SEV2: 'error', SEV3: 'warning', SEV4: 'info' };

export const INCIDENT_STATUS_COLOR = { Investigating: 'error', Monitoring: 'warning', Resolved: 'success' };

export const isIncidentOpen = (incident) => incident?.status !== 'Resolved';

// ----------------------------------------------------------------------
// 12. FRAUD RULES
// ----------------------------------------------------------------------

export const FRAUD_KIND_COLOR = { Velocity: 'warning', Threshold: 'info', 'Risk scoring': 'secondary' };

export const FRAUD_ACTION_COLOR = {
  'Block and review': 'error',
  'Hold payout': 'warning',
  'Manual review': 'info',
  'Rate limit and alert': 'warning',
  'Score only': 'default',
};

// A rule firing often but wrong is worse than one that never fires
export function getPrecision(rule) {
  const fired = rule?.triggered24h ?? 0;
  if (!fired) return null;

  const wrong = (rule.falsePositives7d ?? 0) / 7;
  return Math.max(0, Math.round(((fired - wrong) / fired) * 100));
}

// ----------------------------------------------------------------------
// 13. BLACKLIST
// ----------------------------------------------------------------------

export const BLACKLIST_TYPE_COLOR = {
  User: 'error',
  Device: 'warning',
  'Payment method': 'secondary',
  'IP range': 'info',
};

export const BLACKLIST_TYPE_ICON = {
  User: 'solar:user-block-bold',
  Device: 'solar:smartphone-bold',
  'Payment method': 'solar:card-bold',
  'IP range': 'solar:global-bold',
};

// ----------------------------------------------------------------------
// TABLE SIZING
//
// The dashboard's tables are not paginated, so each one is capped at
// seven rows and scrolls for the rest. The header sticks, so you can
// still read the columns once you have scrolled down a table.
// ----------------------------------------------------------------------

export const TABLE_VISIBLE_ROWS = 7;
export const TABLE_ROW_HEIGHT = 60;
export const TABLE_HEADER_HEIGHT = 56;

export const TABLE_MAX_HEIGHT = TABLE_VISIBLE_ROWS * TABLE_ROW_HEIGHT + TABLE_HEADER_HEIGHT;
