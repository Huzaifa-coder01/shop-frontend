// ----------------------------------------------------------------------
// Commission Master — what the platform charges and why: the commission
// rules, the history of how they changed, the service/booking fees and
// tax on top, and the experiments testing the next rate.
//
// The file also still carries the shared finance helpers and formatters
// the dashboard and the Integrations module read.
// ----------------------------------------------------------------------

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = false;
export const ENABLE_SORTING = false;

// ----------------------------------------------------------------------
// FORMATTERS
// ----------------------------------------------------------------------

export const fUsd = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value ?? 0);

export const fUsdExact = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value ?? 0);

export const fPct = (value) => `${value ?? 0}%`;

export const fSignedUsd = (value) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${fUsd(Math.abs(value ?? 0))}`;

// Period-over-period change; undefined means "no comparison to draw"
export function trend(current, previous) {
  if (previous == null) return undefined;
  if (previous === 0) return current > 0 ? 100 : undefined;

  return Number((((current - previous) / previous) * 100).toFixed(1));
}

// ----------------------------------------------------------------------
// COMMISSION RULES
// ----------------------------------------------------------------------
// Scopes resolve most-specific first: owner beats city, city beats
// category, category beats global.
// ----------------------------------------------------------------------

export const COMMISSION_SCOPES = [
  { value: 'global', label: 'Global (platform-wide)', short: 'Global', color: 'default', icon: 'solar:global-bold', priority: 0 },
  { value: 'category', label: 'Category', short: 'Category', color: 'info', icon: 'solar:box-bold', priority: 1 },
  { value: 'city', label: 'City', short: 'City', color: 'primary', icon: 'solar:city-bold', priority: 2 },
  { value: 'owner', label: 'Per owner', short: 'Owner', color: 'warning', icon: 'solar:user-bold', priority: 3 },
];

export const COMMISSION_SCOPE_MAP = Object.fromEntries(COMMISSION_SCOPES.map((scope) => [scope.value, scope]));

export const COMMISSION_TYPES = [
  { value: 'percentage', label: 'Percentage' },
  { value: 'flat', label: 'Flat amount' },
];

export const CATEGORY_OPTIONS = [
  { value: 'stays', label: 'Stays' },
  { value: 'cars', label: 'Cars' },
  { value: 'combo', label: 'Combo' },
];

export const RULE_STATUS_COLOR = { Active: 'success', Scheduled: 'info', Expired: 'default', Disabled: 'default' };

// Status follows the effective dates, so a rule starts and ends on its own
export function getRuleStatus(rule, now = Date.now()) {
  if (!rule?.enabled) return 'Disabled';

  const from = rule.effectiveFrom ? new Date(rule.effectiveFrom).getTime() : null;
  const to = rule.effectiveTo ? new Date(rule.effectiveTo).getTime() : null;

  if (from && now < from) return 'Scheduled';
  if (to && now > to) return 'Expired';

  return 'Active';
}

export const isRuleLive = (rule, now = Date.now()) => getRuleStatus(rule, now) === 'Active';

// Which rule actually applies to a booking — most specific live rule wins
export function resolveCommission(rules, { category, cityId, ownerId } = {}, now = Date.now()) {
  const matches = (rule) => {
    if (!isRuleLive(rule, now)) return false;
    if (rule.scopeType === 'global') return true;
    if (rule.scopeType === 'category') return rule.targetId === category;
    if (rule.scopeType === 'city') return rule.targetId === cityId;
    if (rule.scopeType === 'owner') return rule.targetId === ownerId;
    return false;
  };

  return rules.filter(matches).sort((a, b) => {
    const byScope = COMMISSION_SCOPE_MAP[b.scopeType].priority - COMMISSION_SCOPE_MAP[a.scopeType].priority;
    if (byScope !== 0) return byScope;

    // Same scope: the rule that started most recently supersedes the older
    // one, so a scheduled rate takes over the day it goes live.
    return new Date(b.effectiveFrom ?? 0) - new Date(a.effectiveFrom ?? 0);
  })[0];
}

export const DEFAULT_COMMISSION_RULE = {
  scopeType: '',
  targetId: '',
  targetLabel: '',
  commissionType: 'percentage',
  value: 0,
  minFee: 0,
  enabled: true,
  effectiveFrom: '',
  effectiveTo: '',
};

// ----------------------------------------------------------------------
// FEES & TAX
// ----------------------------------------------------------------------

export const TAX_APPLIES_TO = [
  { value: 'commission', label: 'Platform commission' },
  { value: 'service_fee', label: 'Service fee' },
  { value: 'booking', label: 'Whole booking' },
];

// ----------------------------------------------------------------------
// PAYOUTS
// ----------------------------------------------------------------------

export const PAYOUT_STATUS_COLOR = {
  Draft: 'default',
  Scheduled: 'info',
  'Awaiting approval': 'warning',
  Processing: 'secondary',
  Released: 'success',
  Failed: 'error',
};

export const PAYOUT_CADENCES = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Every two weeks' },
  { value: 'monthly', label: 'Monthly' },
];

// A batch above the releasing role's single-payout limit needs a checker
export function needsSecondApproval(amount, threshold) {
  if (!threshold) return true;
  return amount > threshold.singlePayout;
}

// ----------------------------------------------------------------------
// REFUNDS & GOODWILL
// ----------------------------------------------------------------------

export const REFUND_TYPES = [
  { value: 'Refund', label: 'Refund', icon: 'solar:restart-bold', color: 'info' },
  { value: 'Goodwill', label: 'Goodwill credit', icon: 'solar:gift-bold', color: 'secondary' },
];

export const REFUND_STATUS_COLOR = { Pending: 'warning', Approved: 'success', Rejected: 'error' };

// ----------------------------------------------------------------------
// DISPUTES & CHARGEBACKS
// ----------------------------------------------------------------------

export const DISPUTE_STATUS_COLOR = {
  Open: 'warning',
  'Evidence submitted': 'info',
  Won: 'success',
  Lost: 'error',
  Expired: 'default',
};

export const DISPUTE_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Open', label: 'Open', color: 'warning' },
  { value: 'Evidence submitted', label: 'Evidence submitted', color: 'info' },
  { value: 'Won', label: 'Won', color: 'success' },
  { value: 'Lost', label: 'Lost', color: 'error' },
];

// ----------------------------------------------------------------------
// GATEWAYS
// ----------------------------------------------------------------------

export const GATEWAY_STATUS_COLOR = { Live: 'success', Sandbox: 'info', Disabled: 'default' };

export const KEY_ROTATION_WARNING_DAYS = 30;

export function getKeyAge(gateway, now = Date.now()) {
  if (!gateway?.keyRotatedAt) return null;
  return Math.floor((now - new Date(gateway.keyRotatedAt).getTime()) / (24 * 60 * 60 * 1000));
}

export function isKeyOverdue(gateway, now = Date.now()) {
  const age = getKeyAge(gateway, now);
  if (age == null) return false;
  return age >= (gateway.rotationDays ?? 90);
}

// ----------------------------------------------------------------------
// RECONCILIATION
// ----------------------------------------------------------------------

export const RECON_STATUS_COLOR = { Balanced: 'success', Variance: 'warning', Investigating: 'info', Resolved: 'success' };

export const getVariance = (run) => (run?.gatewayTotal ?? 0) - (run?.ledgerTotal ?? 0);

// ----------------------------------------------------------------------
// WITHHOLDINGS
// ----------------------------------------------------------------------

export const WITHHOLDING_TYPES = [
  { value: 'Penalty', label: 'Penalty', color: 'error', icon: 'solar:danger-triangle-bold' },
  { value: 'Deduction', label: 'Deduction', color: 'warning', icon: 'solar:bill-cross-bold' },
  { value: 'Hold', label: 'Hold', color: 'info', icon: 'solar:lock-bold' },
];

export const WITHHOLDING_TYPE_MAP = Object.fromEntries(WITHHOLDING_TYPES.map((type) => [type.value, type]));

export const WITHHOLDING_STATUS_COLOR = { Active: 'warning', Released: 'success', Applied: 'default' };

// ----------------------------------------------------------------------
// ACCOUNTING EXPORT
// ----------------------------------------------------------------------

export const EXPORT_DATASETS = [
  { value: 'revenue', label: 'Revenue & GMV summary', description: 'Monthly GMV, commission, fees and net revenue.' },
  { value: 'escrow', label: 'Escrow ledger', description: 'Every hold, release, refund and fee movement.' },
  { value: 'payouts', label: 'Payouts', description: 'Released batches with owner counts and amounts.' },
  { value: 'refunds', label: 'Refunds & goodwill', description: 'Approved refunds and goodwill credits.' },
  { value: 'disputes', label: 'Chargebacks & disputes', description: 'Disputed amounts, outcomes and liability.' },
  { value: 'withholdings', label: 'Withheld funds', description: 'Penalties, deductions and holds.' },
];

export const EXPORT_FORMATS = [
  { value: 'csv', label: 'CSV (generic)', extension: 'csv' },
  { value: 'xero', label: 'Xero — precoded CSV', extension: 'csv' },
  { value: 'quickbooks', label: 'QuickBooks — journal CSV', extension: 'csv' },
  { value: 'sage', label: 'Sage — nominal ledger CSV', extension: 'csv' },
];

// ----------------------------------------------------------------------
// MARGIN
// ----------------------------------------------------------------------
// Net revenue is what the platform keeps: commission and fees earned,
// less refunds, chargebacks and what the gateways charge us.
// ----------------------------------------------------------------------

export function computeMonthTotals(month) {
  const earned = (month.commission ?? 0) + (month.serviceFees ?? 0) + (month.bookingFees ?? 0);
  const costs = (month.refunds ?? 0) + (month.chargebacks ?? 0) + (month.gatewayCost ?? 0);

  return { earned, costs, net: earned - costs };
}

export function computeMargin(month) {
  const { net } = computeMonthTotals(month);
  if (!month.gmv) return 0;

  return Number(((net / month.gmv) * 100).toFixed(1));
}

export function sumMonths(months) {
  return months.reduce(
    (acc, month) => {
      const { earned, costs, net } = computeMonthTotals(month);

      acc.gmv += month.gmv ?? 0;
      acc.commission += month.commission ?? 0;
      acc.serviceFees += month.serviceFees ?? 0;
      acc.bookingFees += month.bookingFees ?? 0;
      acc.refunds += month.refunds ?? 0;
      acc.chargebacks += month.chargebacks ?? 0;
      acc.gatewayCost += month.gatewayCost ?? 0;
      acc.earned += earned;
      acc.costs += costs;
      acc.net += net;

      return acc;
    },
    { gmv: 0, commission: 0, serviceFees: 0, bookingFees: 0, refunds: 0, chargebacks: 0, gatewayCost: 0, earned: 0, costs: 0, net: 0 }
  );
}

// ----------------------------------------------------------------------
// THE LIST
//
// Commission Master is one register of everything that decides what the
// platform charges: the rules, the changes made to them, the fees and
// tax added on top, and the experiments testing the next rate. The type
// tabs group them and the detail modal holds the specifics.
// ----------------------------------------------------------------------

export const COMMISSION_TYPE_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Rule', label: 'Rules', color: 'primary' },
  { value: 'Change', label: 'Change History', color: 'info' },
  { value: 'Fee', label: 'Fees & Tax', color: 'warning' },
  { value: 'Experiment', label: 'Experiments', color: 'secondary' },
];

export const COMMISSION_TYPE_COLOR = Object.fromEntries(COMMISSION_TYPE_OPTIONS.map((option) => [option.value, option.color]));

export const COMMISSION_TYPE_ICON = {
  Rule: 'solar:sale-bold',
  Change: 'solar:history-bold',
  Fee: 'solar:bill-list-bold',
  Experiment: 'solar:test-tube-bold',
};

export const COMMISSION_SEVERITY_COLOR = { live: 'success', scheduled: 'info', attention: 'warning', ended: 'default' };

export const COMMISSION_STATE_OPTIONS = [
  { value: 'all', label: 'All States' },
  { value: 'live', label: 'Live' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'attention', label: 'Needs attention' },
  { value: 'ended', label: 'Ended / disabled' },
];

export const COMMISSION_ACTION_META = {
  // `buttonColor` overrides `color` for the modal's primary button. Editing
  // is the same kind of act as New Rule and Save Rule, so it takes the
  // theme's default button colour rather than a semantic one; the row's
  // icon stays blue to read as an action in a busy table.
  edit: { label: 'Edit Rule', icon: 'solar:pen-bold', color: 'info', buttonColor: 'inherit', tooltip: 'Edit this rule' },
  start: { label: 'Start', icon: 'solar:play-bold', color: 'success', tooltip: 'Start this experiment' },
  pause: { label: 'Pause', icon: 'solar:pause-bold', color: 'warning', tooltip: 'Pause this experiment' },
  resume: { label: 'Resume', icon: 'solar:play-bold', color: 'success', tooltip: 'Resume this experiment' },
  conclude: { label: 'Conclude', icon: 'solar:flag-bold', color: 'secondary', tooltip: 'Conclude and record the winner' },
};

// ----------------------------------------------------------------------
// EXPERIMENTS
// ----------------------------------------------------------------------

export const EXPERIMENT_STATUS_COLOR = { Running: 'success', Paused: 'warning', Draft: 'info', Concluded: 'default' };

// Which side is ahead on commission earned — the only measure that settles it
export function getExperimentLift(experiment) {
  const metrics = experiment?.metrics;
  if (!metrics || !metrics.controlCommission) return null;

  return ((metrics.variantCommission - metrics.controlCommission) / metrics.controlCommission) * 100;
}

export const isExperimentLive = (experiment) => experiment?.status === 'Running';

// ----------------------------------------------------------------------

export const COMMISSION_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Item', minWidth: 300 },
  { id: 'type', label: 'Type', minWidth: 160 },
  { id: 'scope', label: 'Applies To', minWidth: 200 },
  { id: 'value', label: 'Rate / Value', align: 'right', minWidth: 140 },
  { id: 'status', label: 'State', minWidth: 140 },
  { id: 'effective', label: 'Effective', minWidth: 150 },
  { id: 'updatedBy', label: 'Changed By', minWidth: 150 },
  { id: 'action', label: 'Actions', width: 120 },
];
