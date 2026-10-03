// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false

// ----------------------------------------------------------------------

export const TRANSACTION_TYPES = [
  { value: 'instant_payment', label: 'Instant Payment' },
  { value: 'fund_mode', label: 'Fund Mode (Group Split)' },
  // { value: 'card_topup', label: 'Card Top-up' },
  // { value: 'wallet_withdrawal', label: 'Wallet Withdrawal' },
  { value: 'refund', label: 'Refund Processing' },
];

export const FEE_TYPES = [
  { value: 'percentage', label: 'Percentage' },
  { value: 'flat', label: 'Flat amount' },
];

export const INITIAL_FEE_CONFIGS = [
  { id: 'instant_payment', transactionType: 'instant_payment', feeType: 'percentage', value: 1.5, enabled: true },
  { id: 'fund_mode', transactionType: 'fund_mode', feeType: 'percentage', value: 1, enabled: true },
  // { id: 'card_topup', transactionType: 'card_topup', feeType: 'flat', value: 0.5, enabled: true },
  // { id: 'wallet_withdrawal', transactionType: 'wallet_withdrawal', feeType: 'flat', value: 1.25, enabled: false },
  { id: 'refund', transactionType: 'refund', feeType: 'flat', value: 0, enabled: true },
];

export const DEFAULT_FEE_CONFIG = {
  transactionType: '',
  feeType: 'percentage',
  value: 0,
  enabled: true,
};
