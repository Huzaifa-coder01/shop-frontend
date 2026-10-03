// ----------------------------------------------------------------------
// Column definitions for the breakdown tables. Both consume the same
// `aggregateBy(...)` row shape from `mocks/mock-data.js`
// (`{ label, count, totalFee, avgFee, percentOfTotal }`) — only the
// grouping key differs (transaction type / group).
// ----------------------------------------------------------------------

export const REVENUE_BY_TYPE_HEAD = [
  { id: 'label', label: 'Transaction Type' },
  { id: 'count', label: 'Transactions', align: 'right' },
  { id: 'totalFee', label: 'Total Fee Collected', align: 'right' },
  { id: 'avgFee', label: 'Avg. Fee / Transaction', align: 'right' },
  { id: 'percentOfTotal', label: '% of Total Revenue', align: 'right' },
];

export const REVENUE_BY_GROUP_HEAD = [
  { id: 'label', label: 'Group Name' },
  { id: 'count', label: 'Transaction Count', align: 'right' },
  { id: 'totalFee', label: 'Total Fees Generated', align: 'right' },
  { id: 'avgFee', label: 'Avg. Fee', align: 'right' },
];
