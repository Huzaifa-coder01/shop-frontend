export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;

export const TRANSACTION_TYPES = [
  { value: 'instant_payment', label: 'Instant Payment' },
  { value: 'fund_mode', label: 'Fund Mode (Group Split)' },
  { value: 'refund', label: 'Refund Processing' },
];

export const FEE_TYPES = [
  { value: 'percentage', label: 'Percentage' },
  { value: 'flat', label: 'Flat amount' },
];

export const INITIAL_FEE_CONFIGS = [
  { id: 'instant_payment', transactionType: 'instant_payment', feeType: 'percentage', value: 1.5, enabled: true },
  { id: 'fund_mode', transactionType: 'fund_mode', feeType: 'percentage', value: 1, enabled: true },
  { id: 'refund', transactionType: 'refund', feeType: 'flat', value: 0, enabled: true },
];

export const DEFAULT_FEE_CONFIG = {
  transactionType: '',
  feeType: 'percentage',
  value: 0,
  enabled: true,
};
