// ----------------------------------------------------------------------
// Backup and recovery mock data. Each record is one job or policy that
// protects or moves platform data — a backup schedule and the copies it
// produced, an export, the retention rules, disaster recovery, a bulk
// migration or an environment clone.
//
// Figures line up with the rest of the panel: the same storage buckets
// System Health reports, the same 4.12.0 release, the same 8 live cities.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const hoursAgo = (value) => new Date(Date.now() - value * HOUR).toISOString();
const minutesAgo = (value) => new Date(Date.now() - value * 60 * 1000).toISOString();

// ----------------------------------------------------------------------
// 1, 2. BACKUP SCHEDULES AND THE COPIES THEY PRODUCE
// ----------------------------------------------------------------------

const SCHEDULES = [
  {
    id: 'BK-SCH-01',
    name: 'Nightly Full Database',
    subtitle: 'Complete PostgreSQL dump, all schemas',
    scope: 'Database',
    cadence: 'Daily',
    window: '02:00 UTC',
    enabled: true,
    sizeGb: 486.2,
    durationMinutes: 42,
    retentionDays: 30,
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
    lastRunAt: hoursAgo(9),
    lastResult: 'Succeeded',
    owner: 'Engineering',
  },
  {
    id: 'BK-SCH-02',
    name: 'Hourly Incremental (WAL)',
    subtitle: 'Write-ahead log shipping — what makes point-in-time restore possible',
    scope: 'Database',
    cadence: 'Hourly',
    window: 'Every hour, on the hour',
    enabled: true,
    sizeGb: 12.4,
    durationMinutes: 3,
    retentionDays: 35,
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
    lastRunAt: minutesAgo(24),
    lastResult: 'Succeeded',
    owner: 'Engineering',
  },
  {
    id: 'BK-SCH-03',
    name: 'Weekly Media Snapshot',
    subtitle: 'Property and vehicle media buckets',
    scope: 'Media storage',
    cadence: 'Weekly',
    window: 'Sunday 03:00 UTC',
    enabled: true,
    sizeGb: 4820,
    durationMinutes: 186,
    retentionDays: 90,
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
    lastRunAt: daysAgo(2),
    lastResult: 'Succeeded',
    owner: 'Engineering',
  },
  {
    id: 'BK-SCH-04',
    name: 'Monthly Compliance Archive',
    subtitle: 'KYC documents and finance ledgers, held for audit',
    scope: 'Documents & ledger',
    cadence: 'Monthly',
    window: '1st of the month, 04:00 UTC',
    enabled: true,
    sizeGb: 862,
    durationMinutes: 94,
    retentionDays: 2555,
    destination: 'Glacier Deep Archive',
    encrypted: true,
    lastRunAt: daysAgo(41),
    lastResult: 'Succeeded',
    owner: 'Compliance',
  },
  {
    id: 'BK-SCH-05',
    name: 'Analytics Warehouse Sync',
    subtitle: 'Paused while the warehouse backfills',
    scope: 'Warehouse',
    cadence: 'Daily',
    window: '05:00 UTC',
    enabled: false,
    sizeGb: 148,
    durationMinutes: 22,
    retentionDays: 14,
    destination: 'newinsaf-backups (eu-west-1)',
    encrypted: true,
    lastRunAt: daysAgo(6),
    lastResult: 'Skipped',
    owner: 'Finance',
  },
];

const COPIES = [
  {
    id: 'BK-2214',
    name: 'Pre-deploy snapshot — 4.12.0',
    subtitle: 'Taken by hand before the combo booking release',
    scope: 'Database',
    cadence: null,
    enabled: true,
    sizeGb: 482.8,
    durationMinutes: 39,
    onDemand: true,
    restorable: true,
    lastRunAt: daysAgo(3),
    lastResult: 'Succeeded',
    owner: 'Usman Tariq',
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
  },
  {
    id: 'BK-2213',
    name: 'Pre-migration snapshot — commission rules',
    subtitle: 'Taken before the commission rate change',
    scope: 'Database',
    cadence: null,
    enabled: true,
    sizeGb: 479.1,
    durationMinutes: 38,
    onDemand: true,
    restorable: true,
    lastRunAt: daysAgo(14),
    lastResult: 'Succeeded',
    owner: 'Ayesha Khan',
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
  },
  {
    id: 'BK-2212',
    name: 'On-demand snapshot — media buckets',
    subtitle: 'Ran out of disk on the backup target part-way through',
    scope: 'Media storage',
    cadence: null,
    enabled: true,
    sizeGb: null,
    durationMinutes: 12,
    onDemand: true,
    restorable: false,
    lastRunAt: daysAgo(8),
    lastResult: 'Failed',
    failureReason: 'Backup target out of space — lifecycle policy has since archived 1.2 TB',
    owner: 'Bilal Ahmed',
    destination: 'newinsaf-backups (eu-central-1)',
    encrypted: true,
  },
];

// Point-in-time restore is a capability, not a job, so it gets its own row
const PITR = {
  id: 'BK-PITR',
  name: 'Point-in-Time Restore',
  subtitle: 'Rewind the database to any moment inside the retained window',
  scope: 'Database',
  windowDays: 35,
  granularity: '5 minutes',
  oldestPoint: daysAgo(35),
  newestPoint: minutesAgo(24),
  lastUsedAt: daysAgo(58),
  lastUsedBy: 'Usman Tariq',
  lastUsedReason: 'Recovered 42 bookings lost to a bad migration',
  owner: 'Engineering',
};

// ----------------------------------------------------------------------
// 3. PLATFORM DATA EXPORTS
// ----------------------------------------------------------------------

const EXPORTS = [
  {
    id: 'EXP-01',
    name: 'Complete Platform Export',
    subtitle: 'Every table, as newline-delimited JSON',
    scope: 'All data',
    format: 'NDJSON + manifest',
    sizeGb: 512.4,
    tables: 148,
    rows: 284600000,
    lastRunAt: daysAgo(12),
    lastResult: 'Ready',
    expiresAt: daysAgo(-18),
    owner: 'Engineering',
  },
  {
    id: 'EXP-02',
    name: 'Finance Ledger Export',
    subtitle: 'Feeds the accounting package — the same datasets Commission Master offers',
    scope: 'Finance',
    format: 'CSV / Xero / QuickBooks / Sage',
    sizeGb: 2.1,
    tables: 9,
    rows: 1284000,
    lastRunAt: hoursAgo(9),
    lastResult: 'Ready',
    expiresAt: daysAgo(-29),
    owner: 'Finance',
  },
  {
    id: 'EXP-03',
    name: 'Subject Data Export (GDPR)',
    subtitle: 'Everything held about one customer, on request',
    scope: 'Per customer',
    format: 'JSON + attachments',
    sizeGb: null,
    tables: 34,
    rows: null,
    lastRunAt: daysAgo(4),
    lastResult: 'Ready',
    expiresAt: daysAgo(-3),
    owner: 'Compliance',
  },
];

// ----------------------------------------------------------------------
// 4. RETENTION AND ARCHIVAL POLICY
// ----------------------------------------------------------------------

const POLICIES = [
  {
    id: 'POL-01',
    name: 'Backup Retention Policy',
    subtitle: 'How long each generation of backup is kept',
    scope: 'All backups',
    tiers: [
      { label: 'Daily backups', keep: '30 days' },
      { label: 'Weekly backups', keep: '12 weeks' },
      { label: 'Monthly backups', keep: '12 months' },
      { label: 'Yearly archives', keep: '7 years' },
    ],
    totalStoredGb: 9840,
    lastRunAt: daysAgo(64),
    owner: 'Engineering',
  },
  {
    id: 'POL-02',
    name: 'Cold Storage Archival',
    subtitle: 'When backups move to cheaper, slower storage',
    scope: 'Backups over 90 days',
    tiers: [
      { label: 'Standard storage', keep: 'First 90 days' },
      { label: 'Infrequent access', keep: 'Days 90 – 365' },
      { label: 'Glacier Deep Archive', keep: 'Beyond 1 year' },
    ],
    totalStoredGb: 6240,
    restoreHours: 12,
    lastRunAt: daysAgo(64),
    owner: 'Engineering',
  },
  {
    id: 'POL-03',
    name: 'Data Residency',
    subtitle: 'Where each region’s backups are allowed to live',
    scope: 'All regions',
    tiers: [
      { label: 'PK, AE, TR data', keep: 'eu-central-1 only' },
      { label: 'Media derivatives', keep: 'Any EU region' },
      { label: 'Compliance archive', keep: 'eu-central-1, never replicated' },
    ],
    totalStoredGb: null,
    lastRunAt: daysAgo(210),
    owner: 'Compliance',
  },
];

// ----------------------------------------------------------------------
// 5, 6. DISASTER RECOVERY AND DELETED RECORD RECOVERY
// ----------------------------------------------------------------------

const RECOVERY = [
  {
    id: 'DR-01',
    name: 'Disaster Recovery Runbook',
    subtitle: 'The steps to bring the platform back in another region',
    scope: 'Whole platform',
    version: 'v3.1',
    rtoMinutes: 120,
    rpoMinutes: 5,
    steps: 14,
    lastTestedAt: daysAgo(46),
    lastResult: 'Passed',
    lastDurationMinutes: 94,
    owner: 'Engineering',
  },
  {
    id: 'DR-02',
    name: 'Failover Drill — Database',
    subtitle: 'Promote the replica and run on it for an hour',
    scope: 'Database',
    version: 'v2.4',
    rtoMinutes: 60,
    rpoMinutes: 5,
    steps: 6,
    lastTestedAt: daysAgo(118),
    lastResult: 'Passed',
    lastDurationMinutes: 42,
    owner: 'Engineering',
  },
  {
    id: 'DR-03',
    name: 'Deleted Record Recovery',
    subtitle: 'Soft-deleted rows can be brought back inside the grace window',
    scope: 'All soft deletes',
    graceDays: 30,
    recoverableNow: 1284,
    expiringThisWeek: 96,
    breakdown: [
      { label: 'Bookings', count: 412 },
      { label: 'Listings', count: 286 },
      { label: 'Reviews', count: 342 },
      { label: 'Customer accounts', count: 148 },
      { label: 'Owner payouts', count: 96 },
    ],
    lastRunAt: hoursAgo(3),
    lastResult: 'Available',
    owner: 'Support',
  },
];

// ----------------------------------------------------------------------
// 7. BULK IMPORT AND MIGRATION
// ----------------------------------------------------------------------

const MIGRATIONS = [
  {
    id: 'MIG-01',
    name: 'Bulk Listing Import',
    subtitle: 'CSV upload for onboarding a property portfolio',
    scope: 'Listings',
    template: 'newinsaf-listings-v4.csv',
    lastRunAt: daysAgo(6),
    lastResult: 'Succeeded',
    rowsProcessed: 1284,
    rowsFailed: 0,
    owner: 'Partnerships',
  },
  {
    id: 'MIG-02',
    name: 'Bulk Owner Import',
    subtitle: 'Owner accounts with bank details and tax registration',
    scope: 'Owners',
    template: 'newinsaf-owners-v2.csv',
    lastRunAt: daysAgo(19),
    lastResult: 'Partial',
    rowsProcessed: 486,
    rowsFailed: 14,
    failureReason: '14 rows rejected — IBAN failed checksum validation',
    owner: 'Partnerships',
  },
  {
    id: 'MIG-03',
    name: 'Legacy CRM Migration',
    subtitle: 'One-off move off the retired CRM',
    scope: 'Customers',
    template: null,
    lastRunAt: daysAgo(96),
    lastResult: 'Succeeded',
    rowsProcessed: 148200,
    rowsFailed: 0,
    owner: 'Engineering',
  },
];

// ----------------------------------------------------------------------
// 8. ENVIRONMENT CLONING
// ----------------------------------------------------------------------

const ENVIRONMENTS = [
  {
    id: 'ENV-01',
    name: 'Staging Clone',
    subtitle: 'Production data, masked, for release testing',
    scope: 'staging-api.newinsaf.pk',
    masked: true,
    sizeGb: 486.2,
    durationMinutes: 64,
    lastRunAt: daysAgo(4),
    lastResult: 'Succeeded',
    owner: 'Engineering',
  },
  {
    id: 'ENV-02',
    name: 'QA Sandbox Clone',
    subtitle: 'Smaller slice — 4 cities only',
    scope: 'qa-api.newinsaf.pk',
    masked: true,
    sizeGb: 84.6,
    durationMinutes: 18,
    lastRunAt: daysAgo(11),
    lastResult: 'Succeeded',
    owner: 'QA',
  },
  {
    id: 'ENV-03',
    name: 'Demo Environment Clone',
    subtitle: 'Synthetic data for sales demos — never real customers',
    scope: 'demo.newinsaf.pk',
    masked: true,
    synthetic: true,
    sizeGb: 12.1,
    durationMinutes: 6,
    lastRunAt: daysAgo(34),
    lastResult: 'Succeeded',
    owner: 'Growth',
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
//
// The module mutates these copies so a run, a restore, a drill or a
// clone is still there when you come back to the list.
// ----------------------------------------------------------------------

let schedules = [...SCHEDULES];
let copies = [...COPIES];
let exports_ = [...EXPORTS];
let recovery = [...RECOVERY];
let migrations = [...MIGRATIONS];
let environments = [...ENVIRONMENTS];
let pitr = { ...PITR };

const policies = [...POLICIES];

let sequence = 0;
const nextId = (prefix) => {
  sequence += 1;
  return `${prefix}-${Date.now().toString().slice(-5)}${sequence}`;
};

export const getSchedules = () => schedules;
export const getCopies = () => copies;
export const getExports = () => exports_;
export const getPolicies = () => policies;
export const getRecovery = () => recovery;
export const getMigrations = () => migrations;
export const getEnvironments = () => environments;
export const getPitr = () => pitr;

// --- 1. running a schedule, which produces a new copy ---

export function runSchedule(scheduleId, actor = 'Super Admin') {
  const schedule = schedules.find((item) => item.id === scheduleId);
  if (!schedule) return schedules;

  const now = new Date().toISOString();

  schedules = schedules.map((item) => (item.id === scheduleId ? { ...item, lastRunAt: now, lastResult: 'Succeeded' } : item));

  copies = [
    {
      id: nextId('BK'),
      name: `${schedule.name} — manual run`,
      subtitle: `Started by hand from the Backups screen`,
      scope: schedule.scope,
      cadence: null,
      enabled: true,
      sizeGb: schedule.sizeGb,
      durationMinutes: schedule.durationMinutes,
      onDemand: true,
      restorable: true,
      lastRunAt: now,
      lastResult: 'Succeeded',
      owner: actor,
      destination: schedule.destination,
      encrypted: schedule.encrypted,
    },
    ...copies,
  ];

  return schedules;
}

export function toggleSchedule(scheduleId) {
  schedules = schedules.map((item) => (item.id === scheduleId ? { ...item, enabled: !item.enabled } : item));
  return schedules;
}

// --- 2. restoring from a copy, or to a point in time ---

export function restoreFromCopy(copyId, actor = 'Super Admin') {
  const now = new Date().toISOString();

  copies = copies.map((item) => (item.id === copyId ? { ...item, restoredAt: now, restoredBy: actor } : item));
  return copies;
}

export function restoreToPoint(actor = 'Super Admin', reason = 'Restored from the Backups screen') {
  pitr = { ...pitr, lastUsedAt: new Date().toISOString(), lastUsedBy: actor, lastUsedReason: reason };
  return pitr;
}

// --- 3. generating an export ---

export function generateExport(exportId, actor = 'Super Admin') {
  exports_ = exports_.map((item) => (item.id === exportId ? { ...item, lastRunAt: new Date().toISOString(), lastResult: 'Ready', owner: actor } : item));
  return exports_;
}

// --- 5. running a recovery drill ---

export function runRecoveryTest(recoveryId, actor = 'Super Admin') {
  recovery = recovery.map((item) => (item.id === recoveryId ? { ...item, lastTestedAt: new Date().toISOString(), lastResult: 'Passed', testedBy: actor } : item));
  return recovery;
}

// --- 6. recovering soft-deleted records ---

export function recoverDeleted(count = 0, actor = 'Super Admin') {
  recovery = recovery.map((item) =>
    item.id === 'DR-03'
      ? {
          ...item,
          recoverableNow: Math.max(0, item.recoverableNow - count),
          lastRunAt: new Date().toISOString(),
          lastResult: 'Available',
          recoveredBy: actor,
        }
      : item
  );
  return recovery;
}

// --- 7. running a migration ---

export function runMigration(migrationId, actor = 'Super Admin') {
  migrations = migrations.map((item) => (item.id === migrationId ? { ...item, lastRunAt: new Date().toISOString(), lastResult: 'Succeeded', rowsFailed: 0, owner: actor } : item));
  return migrations;
}

// --- 8. cloning an environment ---

export function cloneEnvironment(environmentId, actor = 'Super Admin') {
  environments = environments.map((item) => (item.id === environmentId ? { ...item, lastRunAt: new Date().toISOString(), lastResult: 'Succeeded', owner: actor } : item));
  return environments;
}
