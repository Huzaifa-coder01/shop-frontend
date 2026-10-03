export const STATUS_COLOR = {
  Paid: 'success',
  'In Transit': 'info',
  Failed: 'error',
};

export const PAYOUT_BATCHES_HEAD = [
  { id: 'id', label: 'Payout ID' },
  { id: 'stripePayoutId', label: 'Stripe Reference' },
  { id: 'period', label: 'Settlement Period' },
  { id: 'transactionCount', label: 'Transactions', align: 'right' },
  { id: 'grossFeeRevenue', label: 'Gross Fee Revenue', align: 'right' },
  { id: 'interchangeCost', label: 'Interchange', align: 'right' },
  { id: 'processingFee', label: 'Processing Fee', align: 'right' },
  { id: 'netPayout', label: 'Net Payout', align: 'right' },
  { id: 'status', label: 'Status' },
  { id: 'payoutDate', label: 'Paid On' },
  { id: 'action', label: 'Actions', align: 'right' },
];
