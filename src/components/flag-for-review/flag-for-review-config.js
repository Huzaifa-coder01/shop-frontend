// ----------------------------------------------------------------------
// Shared "Flag for Review" reason list, used by every module's Flag for
// Review action (Funds, Virtual Cards, Transactions, ...). Kept generic
// on purpose — the backend resolves the flagged entity/user from the
// record ID sent with the request, so the frontend only needs to capture
// intent (type + reason), not entity details.
// ----------------------------------------------------------------------

export const FLAG_REVIEW_TYPE_OPTIONS = [
  { value: 'Suspicious Activity', label: 'Suspicious Activity' },
  { value: 'Potential Fraud', label: 'Potential Fraud' },
  { value: 'Unusual Amount', label: 'Unusual Amount' },
  { value: 'Policy Violation', label: 'Policy Violation' },
  { value: 'Duplicate / Error', label: 'Duplicate / Error' },
  { value: 'Other', label: 'Other' },
];
