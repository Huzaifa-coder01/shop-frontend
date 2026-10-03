export const DEFAULT_DENSE = false;

export const ENABLE_SORTING = true;

export const SHOW_DENSE_TOGGLE = true;

export const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  kycStatus: 'all',
  riskLevel: 'all',
  city: 'all',
};

export const CUSTOMER_STATUS_OPTIONS = [
  { value: 'all', label: 'All Customers', color: 'default' },
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'suspended', label: 'Suspended', color: 'warning' },
  { value: 'banned', label: 'Banned', color: 'error' },
];

export const KYC_STATUS_OPTIONS = [
  { value: 'all', label: 'All KYC Statuses' },
  { value: 'verified', label: 'Verified' },
  { value: 'pending', label: 'Pending Review' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'not_started', label: 'Not Started' },
];

export const RISK_LEVEL_OPTIONS = [
  { value: 'all', label: 'All Risk Levels' },
  { value: 'low', label: 'Low Risk' },
  { value: 'medium', label: 'Medium Risk' },
  { value: 'high', label: 'High Risk' },
];

export const CUSTOMER_FILTER_FIELDS = [
  {
    key: 'kycStatus',
    label: 'KYC Status',
    type: 'select',
    options: KYC_STATUS_OPTIONS,
  },
  {
    key: 'riskLevel',
    label: 'Risk Level',
    type: 'select',
    options: RISK_LEVEL_OPTIONS,
  },
  {
    key: 'city',
    label: 'City',
    type: 'select',
    options: [
      { value: 'all', label: 'All Cities' },
      { value: 'Manchester', label: 'Manchester' },
      { value: 'London', label: 'London' },
      { value: 'Birmingham', label: 'Birmingham' },
      { value: 'Leeds', label: 'Leeds' },
    ],
  },
];

export const TABLE_HEAD = [
  { id: 'serial', label: '#', width: 60 },
  { id: 'customer', label: 'Customer', width: 280 },
  { id: 'phone', label: 'Phone' },
  { id: 'status', label: 'Status' },
  { id: 'kycStatus', label: 'KYC' },
  { id: 'riskLevel', label: 'Risk' },
  { id: 'bookings', label: 'Bookings', align: 'center' },
  { id: 'spent', label: 'Total Spent' },
  { id: 'joinedAt', label: 'Joined' },
  { id: 'lastActive', label: 'Last Active' },
  { id: '', width: 80 },
];

export const STATUS_COLOR = {
  active: 'success',
  suspended: 'warning',
  banned: 'error',
};

export const KYC_STATUS_COLOR = {
  verified: 'success',
  pending: 'warning',
  rejected: 'error',
  not_started: 'default',
};

export const RISK_COLOR = {
  low: 'success',
  medium: 'warning',
  high: 'error',
};
