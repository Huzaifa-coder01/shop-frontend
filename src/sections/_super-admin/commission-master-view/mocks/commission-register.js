// ----------------------------------------------------------------------
// THE REGISTER
//
// One row per item, whatever kind it is. Each adapter maps its source
// record onto the shared shape the table and the detail modal read, and
// keeps `raw` so the modal can show the type-specific detail without
// every type needing its own column.
// ----------------------------------------------------------------------

import { COMMISSION_SCOPE_MAP, TAX_APPLIES_TO, fPct, fUsd, getRuleStatus } from '../commission-master-config';
import { concludeExperiment, getExperiments, pauseExperiment, resumeExperiment, startExperiment } from './mock-experiments';
import { getCommissionHistory, getCommissionRules, getFeeConfig } from './mock-finance';

// ----------------------------------------------------------------------

const row = (fields) => ({ scope: '—', value: '—', action: null, ...fields });

const formatRate = (rule) => (rule.commissionType === 'percentage' ? fPct(rule.value) : fUsd(rule.value));

// --- 1. commission rules — global, category, city, per owner ---
function ruleRows() {
  return getCommissionRules().map((rule) => {
    const status = getRuleStatus(rule);
    const scope = COMMISSION_SCOPE_MAP[rule.scopeType];

    return row({
      id: rule.id,
      name: `${scope?.short ?? rule.scopeType} · ${rule.targetLabel}`,
      subtitle: rule.note || 'No note recorded',
      type: 'Rule',
      scope: scope?.label ?? rule.scopeType,
      value: formatRate(rule),
      status,
      severity: status === 'Active' ? 'live' : status === 'Scheduled' ? 'scheduled' : 'ended',
      effectiveFrom: rule.effectiveFrom,
      effectiveTo: rule.effectiveTo,
      updatedBy: rule.createdBy,
      action: 'edit',
      raw: rule,
    });
  });
}

// --- 2. change history with effective dates ---
function changeRows() {
  const now = Date.now();

  return getCommissionHistory().map((entry) => {
    const pending = entry.effectiveFrom && new Date(entry.effectiveFrom).getTime() > now;

    return row({
      id: entry.id,
      name: `${entry.field} — ${entry.from} → ${entry.to}`,
      subtitle: entry.note || 'No reason recorded',
      type: 'Change',
      scope: entry.scopeLabel,
      value: entry.to,
      status: pending ? 'Takes effect later' : 'In force',
      severity: pending ? 'scheduled' : 'live',
      effectiveFrom: entry.effectiveFrom,
      updatedBy: entry.changedBy,
      changedAt: entry.changedAt,
      ruleId: entry.ruleId,
      raw: entry,
    });
  });
}

// --- 3. service fee, booking fee and tax configuration ---
function feeRows() {
  const config = getFeeConfig();

  const fees = [
    {
      id: 'FEE-SERVICE',
      name: 'Service Fee',
      subtitle: `Charged to the customer on top of commission, capped at ${fUsd(config.serviceFeeCap)}`,
      value: fPct(config.serviceFeePct),
      detail: { rate: config.serviceFeePct, cap: config.serviceFeeCap, unit: '%' },
    },
    {
      id: 'FEE-BOOKING',
      name: 'Booking Fee',
      subtitle: 'Flat fee added to every confirmed booking',
      value: fUsd(config.bookingFee),
      detail: { rate: config.bookingFee, unit: '$' },
    },
    {
      id: 'FEE-CANCELLATION',
      name: 'Cancellation Fee',
      subtitle: 'Share of the booking retained when a customer cancels late',
      value: fPct(config.cancellationFeePct),
      detail: { rate: config.cancellationFeePct, unit: '%' },
    },
    {
      id: 'FEE-PROCESSING',
      name: 'Payment Processing',
      subtitle: 'What the gateway takes, passed through at cost',
      value: `${fPct(config.paymentProcessingPct)} + ${fUsd(config.paymentProcessingFlat)}`,
      detail: { rate: config.paymentProcessingPct, flat: config.paymentProcessingFlat, unit: '%' },
    },
  ].map((fee) =>
    row({
      ...fee,
      type: 'Fee',
      scope: 'Platform-wide',
      status: 'Applied',
      severity: 'live',
      updatedBy: 'Finance',
      isFee: true,
      raw: { ...fee.detail, config },
    })
  );

  const taxes = (config.taxes ?? []).map((tax) =>
    row({
      id: tax.id,
      name: tax.name,
      subtitle: `Applies to ${TAX_APPLIES_TO.find((option) => option.value === tax.appliesTo)?.label ?? tax.appliesTo}`,
      type: 'Fee',
      scope: `${tax.country} · Tax`,
      value: fPct(tax.rate),
      status: tax.enabled ? 'Collected' : 'Not collected',
      severity: tax.enabled ? 'live' : 'ended',
      updatedBy: 'Finance',
      isTax: true,
      raw: tax,
    })
  );

  return [...fees, ...taxes];
}

// --- 4. dynamic commission experiments by segment or city ---
function experimentRows() {
  return getExperiments().map((experiment) => {
    const running = experiment.status === 'Running';
    const concluded = experiment.status === 'Concluded';

    const actionFor = () => {
      if (experiment.status === 'Draft') return 'start';
      if (experiment.status === 'Running') return 'pause';
      if (experiment.status === 'Paused') return 'resume';
      return null;
    };

    return row({
      id: experiment.id,
      name: experiment.name,
      subtitle: experiment.hypothesis,
      type: 'Experiment',
      scope: `${experiment.segmentType === 'city' ? 'City' : 'Segment'} · ${experiment.segmentLabel}`,
      value: `${fPct(experiment.variantValue)} vs ${fPct(experiment.controlValue)}`,
      status: concluded ? experiment.outcome ?? 'Concluded' : experiment.status,
      severity: running ? 'live' : experiment.status === 'Paused' ? 'attention' : experiment.status === 'Draft' ? 'scheduled' : 'ended',
      effectiveFrom: experiment.startedAt,
      effectiveTo: experiment.endsAt,
      updatedBy: experiment.owner,
      action: actionFor(),
      isExperiment: true,
      raw: experiment,
    });
  });
}

export function getCommissionItems() {
  return [...ruleRows(), ...changeRows(), ...feeRows(), ...experimentRows()];
}

// ----------------------------------------------------------------------
// One entry point for the row action, so neither the list nor the modal
// needs to know which group a record came from. Editing a rule is handled
// by the list itself, which owns the rule form.
// ----------------------------------------------------------------------

export function runCommissionAction(item, actor = 'Super Admin') {
  if (item.type !== 'Experiment') return null;

  if (item.action === 'start') {
    startExperiment(item.id, actor);
    return `${item.name} started`;
  }

  if (item.action === 'pause') {
    pauseExperiment(item.id);
    return `${item.name} paused`;
  }

  if (item.action === 'resume') {
    resumeExperiment(item.id);
    return `${item.name} resumed`;
  }

  return null;
}

// Concluding is offered from the modal only — it records a winner and
// cannot be undone from this screen.
export function concludeFromModal(item, actor = 'Super Admin') {
  if (item.type !== 'Experiment' || item.status === 'Concluded') return null;

  concludeExperiment(item.id, actor);
  return `${item.name} concluded`;
}

export const canConclude = (item) => item.type === 'Experiment' && item.raw.status !== 'Concluded' && item.raw.status !== 'Draft';

// The changes recorded against one rule, newest first — shown in a rule's modal
export function getHistoryForRule(ruleId) {
  return getCommissionHistory().filter((entry) => entry.ruleId === ruleId);
}
