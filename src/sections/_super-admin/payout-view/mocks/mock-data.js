// ----------------------------------------------------------------------
// Payout batches — per the SRS glossary's "Financial Report": an
// exportable summary of payouts, interchange, and fee data for a
// selected period, used by Finance for accounting/reconciliation.
//
// Each row is a Stripe payout that already happened — Spiltz can only
// report on these, never trigger one manually (SRS exclusion: "No
// admin-initiated manual bank payouts — refunds must go through the
// Stripe Refund API only"). `netPayout` is what actually lands in
// Spiltz's bank account: the platform's own collection-fee revenue for
// the period, minus what Stripe took in interchange + processing.
// ----------------------------------------------------------------------

import dayjs from 'dayjs';

// Anchor "today" the same way Revenue Reports does, so periods land on
// the most recent mock batches instead of drifting with the real clock.
export const PAYOUT_TODAY = dayjs('2026-07-08');

function payoutBatch({ id, stripePayoutId, periodStart, periodEnd, payoutDate, transactionCount, grossFeeRevenue, interchangeCost, processingFee, status }) {
  const netPayout = Math.round((grossFeeRevenue - interchangeCost - processingFee) * 100) / 100;
  return { id, stripePayoutId, periodStart, periodEnd, payoutDate, transactionCount, grossFeeRevenue, interchangeCost, processingFee, netPayout, status };
}

export const MOCK_PAYOUTS = [
  payoutBatch({
    id: 'PO-20260708',
    stripePayoutId: 'po_1PXk7Q2eZvKYlo2C9f3A',
    periodStart: '2026-06-30',
    periodEnd: '2026-07-06',
    payoutDate: '2026-07-08T09:00:00Z',
    transactionCount: 412,
    grossFeeRevenue: 1842.5,
    interchangeCost: 312.4,
    processingFee: 184.2,
    status: 'Paid',
  }),
  payoutBatch({
    id: 'PO-20260701',
    stripePayoutId: 'po_1PX9nM2eZvKYlo2CmR1B',
    periodStart: '2026-06-23',
    periodEnd: '2026-06-29',
    payoutDate: '2026-07-01T09:00:00Z',
    transactionCount: 389,
    grossFeeRevenue: 1710.2,
    interchangeCost: 289.1,
    processingFee: 171.0,
    status: 'Paid',
  }),
  payoutBatch({
    id: 'PO-20260624',
    stripePayoutId: 'po_1PWzR12eZvKYlo2CdK9T',
    periodStart: '2026-06-16',
    periodEnd: '2026-06-22',
    payoutDate: '2026-06-24T09:00:00Z',
    transactionCount: 401,
    grossFeeRevenue: 1795.8,
    interchangeCost: 305.3,
    processingFee: 179.6,
    status: 'Paid',
  }),
  payoutBatch({
    id: 'PO-20260617',
    stripePayoutId: 'po_1PWq8x2eZvKYlo2CxN2L',
    periodStart: '2026-06-09',
    periodEnd: '2026-06-15',
    payoutDate: '2026-06-17T09:00:00Z',
    transactionCount: 0,
    grossFeeRevenue: 0,
    interchangeCost: 0,
    processingFee: 0,
    status: 'Failed',
  }),
  payoutBatch({
    id: 'PO-20260610',
    stripePayoutId: 'po_1PWfL52eZvKYlo2CqW7X',
    periodStart: '2026-06-02',
    periodEnd: '2026-06-08',
    payoutDate: '2026-06-10T09:00:00Z',
    transactionCount: 378,
    grossFeeRevenue: 1668.9,
    interchangeCost: 281.7,
    processingFee: 166.9,
    status: 'Paid',
  }),
  payoutBatch({
    id: 'PO-20260715',
    stripePayoutId: 'po_1PXtV82eZvKYlo2CbH4M',
    periodStart: '2026-07-07',
    periodEnd: '2026-07-13',
    payoutDate: '2026-07-15T09:00:00Z',
    transactionCount: 156,
    grossFeeRevenue: 702.4,
    interchangeCost: 118.9,
    processingFee: 70.2,
    status: 'In Transit',
  }),
];

// ----------------------------------------------------------------------
// Date range helpers — mirror the Revenue Reports module's shape so the
// two "Fees & Revenue" reporting screens behave consistently.
// ----------------------------------------------------------------------

export function getPeriodRange(rangeDays) {
  const end = PAYOUT_TODAY.endOf('day');
  const start = PAYOUT_TODAY.subtract(rangeDays - 1, 'day').startOf('day');
  return { start, end };
}

export function filterByDateRange(payouts, start, end) {
  const startMs = start.valueOf();
  const endMs = end.valueOf();

  return payouts.filter((payout) => {
    const paidMs = dayjs(payout.payoutDate).valueOf();
    return paidMs >= startMs && paidMs <= endMs;
  });
}

// ----------------------------------------------------------------------
// KPI aggregation over a filtered batch list.
// ----------------------------------------------------------------------

export function computeKpis(payouts) {
  const paidPayouts = payouts.filter((payout) => payout.status === 'Paid');
  const failedPayouts = payouts.filter((payout) => payout.status === 'Failed');

  const netPayoutTotal = paidPayouts.reduce((sum, payout) => sum + payout.netPayout, 0);
  const grossFeeRevenueTotal = paidPayouts.reduce((sum, payout) => sum + payout.grossFeeRevenue, 0);
  const interchangeAndFeesTotal = paidPayouts.reduce((sum, payout) => sum + payout.interchangeCost + payout.processingFee, 0);

  return {
    netPayoutTotal,
    grossFeeRevenueTotal,
    interchangeAndFeesTotal,
    payoutCount: payouts.length,
    failedCount: failedPayouts.length,
  };
}
