// ----------------------------------------------------------------------
// Revenue Reports derives every number from the real transaction records
// in `transactions-view/mocks/mockPayments.js` (feeCollected,
// feeRuleLabel, type, groupId/groupName, status, createdAt) instead of
// hand-authored totals, so this report always matches what's shown on
// the Transactions page. Everything here is a pure function over that
// list — no state, no side effects.
// ----------------------------------------------------------------------

import dayjs from 'dayjs';

// The payout module is this report's transaction source. Aliased on the
// way in so the report keeps its own "payments/transactions" vocabulary.
import { MOCK_PAYOUTS as MOCK_PAYMENTS } from 'src/sections/_super-admin/payouts-authority-view/mocks/mockPayouts';
import { PAYOUT_TYPE_OPTIONS as PAYMENT_TYPE_OPTIONS } from 'src/sections/_super-admin/payouts-authority-view/payouts-config';

export { MOCK_PAYMENTS };

// The mock transactions span ~May-Jul 2026; anchor "today" to the same
// date used elsewhere in this session's mock data so periods land on
// the most recent records instead of drifting with the real clock.
export const REPORT_TODAY = dayjs('2026-07-06');

export const TRANSACTION_TYPES = PAYMENT_TYPE_OPTIONS.filter((option) => option.value !== 'all').map((option) => option.value);

export const TRANSACTION_TYPE_COLOR = PAYMENT_TYPE_OPTIONS.reduce((acc, option) => {
  acc[option.value] = option.color;
  return acc;
}, {});

// ----------------------------------------------------------------------
// Date range helpers
// ----------------------------------------------------------------------

export function getPeriodRange(rangeDays) {
  const end = REPORT_TODAY.endOf('day');
  const start = REPORT_TODAY.subtract(rangeDays - 1, 'day').startOf('day');
  return { start, end };
}

// The "previous period" is the immediately preceding window of the same
// length, so a % change vs last period is always comparing like-for-like.
export function getComparisonRange({ start, end }) {
  const days = end.diff(start, 'day') + 1;
  const prevEnd = start.subtract(1, 'day').endOf('day');
  const prevStart = prevEnd.subtract(days - 1, 'day').startOf('day');
  return { start: prevStart, end: prevEnd };
}

export function filterByDateRange(transactions, start, end) {
  const startMs = start.valueOf();
  const endMs = end.valueOf();

  return transactions.filter((txn) => {
    const createdMs = dayjs(txn.createdAt).valueOf();
    return createdMs >= startMs && createdMs <= endMs;
  });
}

// The date range implies the right chart granularity, mirroring the
// dashboard's Transaction Volume widget (see overview/app/app-transaction-volume.jsx).
export function derivePeriod(rangeDays) {
  if (rangeDays <= 31) return 'Daily';
  if (rangeDays <= 180) return 'Weekly';
  return 'Monthly';
}

// ----------------------------------------------------------------------
// Aggregation
// ----------------------------------------------------------------------

const FEE_GENERATING = (txn) => txn.feeCollected > 0;

// Shared aggregator reused for "by type", "by group", and "by fee rule"
// breakdowns — only the grouping key/label differ.
export function aggregateBy(transactions, keyFn, labelFn) {
  const feeGenerating = transactions.filter(FEE_GENERATING);
  const totalRevenue = feeGenerating.reduce((sum, txn) => sum + txn.feeCollected, 0);

  const groups = new Map();

  feeGenerating.forEach((txn) => {
    const key = keyFn(txn);

    if (!groups.has(key)) {
      groups.set(key, { key, label: labelFn(txn), count: 0, totalFee: 0 });
    }

    const group = groups.get(key);
    group.count += 1;
    group.totalFee += txn.feeCollected;
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      avgFee: group.count ? group.totalFee / group.count : 0,
      percentOfTotal: totalRevenue ? (group.totalFee / totalRevenue) * 100 : 0,
    }))
    .sort((a, b) => b.totalFee - a.totalFee);
}

export function computeKpis(currentTransactions, previousTransactions) {
  const current = currentTransactions.filter(FEE_GENERATING);
  const previous = previousTransactions.filter(FEE_GENERATING);

  const totalRevenue = current.reduce((sum, txn) => sum + txn.feeCollected, 0);
  const previousRevenue = previous.reduce((sum, txn) => sum + txn.feeCollected, 0);
  const percentChange = previousRevenue > 0 ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 : 0;

  const feeGeneratingCount = current.length;
  const previousFeeGeneratingCount = previous.length;
  const feeGeneratingCountChange = previousFeeGeneratingCount > 0 ? ((feeGeneratingCount - previousFeeGeneratingCount) / previousFeeGeneratingCount) * 100 : 0;

  const avgFeePerTransaction = feeGeneratingCount ? totalRevenue / feeGeneratingCount : 0;
  const previousAvgFee = previousFeeGeneratingCount ? previousRevenue / previousFeeGeneratingCount : 0;
  const avgFeeChange = previousAvgFee > 0 ? ((avgFeePerTransaction - previousAvgFee) / previousAvgFee) * 100 : 0;

  const byFeeRule = aggregateBy(
    currentTransactions,
    (txn) => txn.feeRuleLabel,
    (txn) => txn.feeRuleLabel
  );

  return {
    totalRevenue,
    percentChange,
    feeGeneratingCount,
    feeGeneratingCountChange,
    avgFeePerTransaction,
    avgFeeChange,
    byFeeRule,
  };
}

export function computeRefundImpact(transactions) {
  const feeGenerating = transactions.filter(FEE_GENERATING);
  const gross = feeGenerating.reduce((sum, txn) => sum + txn.feeCollected, 0);

  // A refunded transaction's fee is assumed refunded back to the user too.
  const refundedFees = transactions.filter((txn) => txn.status === 'Refunded').reduce((sum, txn) => sum + txn.feeCollected, 0);

  return { gross, refundedFees, net: gross - refundedFees };
}

// ----------------------------------------------------------------------
// Revenue over time — bucketed by day/week/month, one series per
// transaction type, spanning the full selected range (not just the
// dates that happen to have fee-generating transactions), so a quiet
// period shows as a flat line instead of a gap.
// ----------------------------------------------------------------------

function bucketKey(date, period) {
  if (period === 'Daily') return date.format('YYYY-MM-DD');
  if (period === 'Weekly') return date.startOf('week').format('YYYY-MM-DD');
  return date.format('YYYY-MM');
}

function bucketLabel(date, period) {
  if (period === 'Daily') return date.format('DD MMM');
  if (period === 'Weekly') return `Wk of ${date.startOf('week').format('DD MMM')}`;
  return date.format('MMM YYYY');
}

export function getRevenueOverTimeData(transactions, period, start, end) {
  const step = period === 'Monthly' ? 'month' : period === 'Weekly' ? 'week' : 'day';

  const buckets = [];
  const seenKeys = new Set();
  let cursor = start;
  let guard = 0;

  while ((cursor.isBefore(end) || cursor.isSame(end, step)) && guard < 400) {
    const key = bucketKey(cursor, period);

    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      buckets.push({
        key,
        label: bucketLabel(cursor, period),
        values: TRANSACTION_TYPES.reduce((acc, type) => ({ ...acc, [type]: 0 }), {}),
      });
    }

    cursor = cursor.add(1, step);
    guard += 1;
  }

  transactions.forEach((txn) => {
    if (txn.feeCollected <= 0) return;

    const key = bucketKey(dayjs(txn.createdAt), period);
    const bucket = buckets.find((item) => item.key === key);
    if (bucket) bucket.values[txn.type] += txn.feeCollected;
  });

  return {
    categories: buckets.map((bucket) => bucket.label),
    series: TRANSACTION_TYPES.map((type) => ({
      name: type,
      data: buckets.map((bucket) => Math.round(bucket.values[type] * 100) / 100),
    })),
  };
}
