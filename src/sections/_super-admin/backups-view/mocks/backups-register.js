// ----------------------------------------------------------------------
// THE REGISTER
//
// One row per job or policy, whatever kind it is. Each adapter maps its
// source record onto the shared shape the table and the detail modal
// read, and keeps `raw` so the modal can show the type-specific detail
// without every type needing its own column.
// ----------------------------------------------------------------------

import { DRILL_STALE_DAYS, getDaysSince, isOverdue } from '../backups-config';
import {
  cloneEnvironment,
  generateExport,
  getCopies,
  getEnvironments,
  getExports,
  getMigrations,
  getPitr,
  getPolicies,
  getRecovery,
  getSchedules,
  restoreFromCopy,
  restoreToPoint,
  runMigration,
  runRecoveryTest,
  runSchedule,
} from './mock-data';

// ----------------------------------------------------------------------

const row = (fields) => ({ scope: '—', sizeGb: null, cadence: null, action: null, ...fields });

// --- 1. backup schedules ---
function scheduleRows() {
  return getSchedules().map((schedule) => {
    const overdue = isOverdue(schedule);

    return row({
      id: schedule.id,
      name: schedule.name,
      subtitle: schedule.subtitle,
      type: 'Backup',
      scope: schedule.scope,
      sizeGb: schedule.sizeGb,
      cadence: `${schedule.cadence} · ${schedule.window}`,
      status: !schedule.enabled ? 'Paused' : overdue ? 'Overdue' : 'Scheduled',
      severity: !schedule.enabled ? 'off' : overdue ? 'attention' : 'live',
      lastRunAt: schedule.lastRunAt,
      owner: schedule.owner,
      action: schedule.enabled ? 'run' : null,
      raw: schedule,
    });
  });
}

// --- 2. the copies those schedules produced, plus on-demand ones ---
function copyRows() {
  return getCopies().map((copy) => {
    const failed = copy.lastResult === 'Failed';

    return row({
      id: copy.id,
      name: copy.name,
      subtitle: copy.subtitle,
      type: 'Backup',
      scope: copy.scope,
      sizeGb: copy.sizeGb,
      cadence: 'On demand',
      status: failed ? 'Failed' : copy.restoredAt ? 'Restored' : 'Completed',
      severity: failed ? 'critical' : 'live',
      lastRunAt: copy.lastRunAt,
      owner: copy.owner,
      action: copy.restorable ? 'restore' : null,
      raw: copy,
    });
  });
}

// --- 2. point-in-time restore, a capability rather than a job ---
function pitrRow() {
  const pitr = getPitr();

  return row({
    id: pitr.id,
    name: pitr.name,
    subtitle: pitr.subtitle,
    type: 'Backup',
    scope: pitr.scope,
    cadence: `${pitr.windowDays}-day window`,
    status: 'Available',
    severity: 'live',
    lastRunAt: pitr.newestPoint,
    owner: pitr.owner,
    action: 'restore',
    isPitr: true,
    raw: pitr,
  });
}

// --- 3. platform data exports ---
function exportRows() {
  return getExports().map((item) => {
    const stale = getDaysSince(item.lastRunAt) > 30;

    return row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Export',
      scope: item.scope,
      sizeGb: item.sizeGb,
      cadence: 'On demand',
      status: stale ? 'Stale' : item.lastResult,
      severity: stale ? 'attention' : 'live',
      lastRunAt: item.lastRunAt,
      owner: item.owner,
      action: 'generate',
      raw: item,
    });
  });
}

// --- 4. retention and archival policy ---
function policyRows() {
  return getPolicies().map((policy) =>
    row({
      id: policy.id,
      name: policy.name,
      subtitle: policy.subtitle,
      type: 'Policy',
      scope: policy.scope,
      sizeGb: policy.totalStoredGb,
      cadence: 'Always on',
      status: 'Enforced',
      severity: 'live',
      lastRunAt: policy.lastRunAt,
      owner: policy.owner,
      raw: policy,
    })
  );
}

// --- 5, 6. disaster recovery and deleted record recovery ---
function recoveryRows() {
  return getRecovery().map((item) => {
    // Deleted-record recovery reports what is recoverable, not a drill
    if (item.id === 'DR-03') {
      return row({
        id: item.id,
        name: item.name,
        subtitle: item.subtitle,
        type: 'Recovery',
        scope: item.scope,
        cadence: `${item.graceDays}-day grace window`,
        status: `${item.recoverableNow} recoverable`,
        severity: item.expiringThisWeek > 0 ? 'attention' : 'live',
        lastRunAt: item.lastRunAt,
        owner: item.owner,
        action: item.recoverableNow > 0 ? 'restore' : null,
        isDeletedRecovery: true,
        raw: item,
      });
    }

    const stale = getDaysSince(item.lastTestedAt) > DRILL_STALE_DAYS;

    return row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Recovery',
      scope: item.scope,
      cadence: `RTO ${item.rtoMinutes}m · RPO ${item.rpoMinutes}m`,
      status: stale ? 'Test overdue' : item.lastResult,
      severity: stale ? 'attention' : 'live',
      lastRunAt: item.lastTestedAt,
      owner: item.owner,
      version: item.version,
      action: 'test',
      raw: item,
    });
  });
}

// --- 7. bulk import and migration ---
function migrationRows() {
  return getMigrations().map((item) => {
    const partial = item.rowsFailed > 0;

    return row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Migration',
      scope: item.scope,
      cadence: 'On demand',
      status: partial ? 'Partial' : item.lastResult,
      severity: partial ? 'attention' : 'live',
      lastRunAt: item.lastRunAt,
      owner: item.owner,
      action: 'run',
      raw: item,
    });
  });
}

// --- 8. environment clones ---
function environmentRows() {
  return getEnvironments().map((item) => {
    const stale = getDaysSince(item.lastRunAt) > 14;

    return row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Environment',
      scope: item.scope,
      sizeGb: item.sizeGb,
      cadence: 'On demand',
      status: stale ? 'Stale' : 'Fresh',
      severity: stale ? 'attention' : 'live',
      lastRunAt: item.lastRunAt,
      owner: item.owner,
      action: 'clone',
      raw: item,
    });
  });
}

export function getBackupItems() {
  return [...scheduleRows(), pitrRow(), ...copyRows(), ...exportRows(), ...policyRows(), ...recoveryRows(), ...migrationRows(), ...environmentRows()];
}

// ----------------------------------------------------------------------
// One entry point for the row action, so neither the list nor the modal
// needs to know which group a record came from.
// ----------------------------------------------------------------------

export function runBackupAction(item, actor = 'Super Admin') {
  if (item.action === 'run') {
    if (item.type === 'Migration') {
      runMigration(item.id, actor);
      return `${item.name} completed`;
    }

    runSchedule(item.id, actor);
    return `${item.name} started — a new copy has been recorded`;
  }

  if (item.action === 'restore') {
    if (item.isPitr) {
      restoreToPoint(actor);
      return 'Point-in-time restore requested';
    }

    if (item.isDeletedRecovery) {
      // The modal passes a count; a bare row action recovers nothing on its own
      return `${item.raw.recoverableNow} records are recoverable — open the row to choose`;
    }

    restoreFromCopy(item.id, actor);
    return `Restore from ${item.name} requested`;
  }

  if (item.action === 'generate') {
    generateExport(item.id, actor);
    return `${item.name} regenerated`;
  }

  if (item.action === 'test') {
    runRecoveryTest(item.id, actor);
    return `${item.name} drill passed`;
  }

  if (item.action === 'clone') {
    cloneEnvironment(item.id, actor);
    return `${item.name} refreshed from production`;
  }

  return null;
}

// Pausing applies only to a schedule — everything else is run on demand
export const canPause = (item) => item.type === 'Backup' && !!item.raw.cadence;
