// ----------------------------------------------------------------------
// TABLE CONFIGURATION
// ----------------------------------------------------------------------

export const DEFAULT_DENSE = false;

export const ENABLE_SORTING = true;

export const SHOW_DENSE_TOGGLE = true;

// ----------------------------------------------------------------------
// DEFAULT FILTERS
// ----------------------------------------------------------------------

export const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  verificationStatus: 'all',
  payoutStatus: 'all',
  propertyStatus: 'all',
  qualityScore: 'all',
  city: 'all',
};

// ----------------------------------------------------------------------
// OWNER STATUS
// ----------------------------------------------------------------------

export const OWNER_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Owners',
    color: 'default',
  },
  {
    value: 'active',
    label: 'Active',
    color: 'success',
  },
  {
    value: 'suspended',
    label: 'Suspended',
    color: 'warning',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    color: 'error',
  },
];

// ----------------------------------------------------------------------
// VERIFICATION STATUS
// ----------------------------------------------------------------------

export const VERIFICATION_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Verification Statuses',
  },
  {
    value: 'verified',
    label: 'Verified',
  },
  {
    value: 'pending',
    label: 'Pending Review',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
  {
    value: 'changes_requested',
    label: 'Changes Requested',
  },
  {
    value: 'not_started',
    label: 'Not Started',
  },
];

// ----------------------------------------------------------------------
// PAYOUT STATUS
// ----------------------------------------------------------------------

export const PAYOUT_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Payout Statuses',
  },
  {
    value: 'active',
    label: 'Active',
  },
  {
    value: 'pending',
    label: 'Pending Setup',
  },
  {
    value: 'under_review',
    label: 'Under Review',
  },
  {
    value: 'restricted',
    label: 'Restricted',
  },
  {
    value: 'not_configured',
    label: 'Not Configured',
  },
];

// ----------------------------------------------------------------------
// PROPERTY STATUS
// ----------------------------------------------------------------------

export const PROPERTY_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Properties',
  },
  {
    value: 'approved',
    label: 'Approved',
  },
  {
    value: 'pending',
    label: 'Pending Approval',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
  {
    value: 'changes_requested',
    label: 'Changes Requested',
  },
  {
    value: 'unpublished',
    label: 'Unpublished',
  },
];

// ----------------------------------------------------------------------
// QUALITY SCORE
// ----------------------------------------------------------------------

export const QUALITY_SCORE_OPTIONS = [
  {
    value: 'all',
    label: 'All Quality Scores',
  },
  {
    value: 'excellent',
    label: 'Excellent (90+)',
  },
  {
    value: 'good',
    label: 'Good (75-89)',
  },
  {
    value: 'average',
    label: 'Average (50-74)',
  },
  {
    value: 'poor',
    label: 'Poor (Below 50)',
  },
];

// ----------------------------------------------------------------------
// CITY OPTIONS
// ----------------------------------------------------------------------

export const CITY_OPTIONS = [
  {
    value: 'all',
    label: 'All Cities',
  },
  {
    value: 'Manchester',
    label: 'Manchester',
  },
  {
    value: 'London',
    label: 'London',
  },
  {
    value: 'Birmingham',
    label: 'Birmingham',
  },
  {
    value: 'Leeds',
    label: 'Leeds',
  },
];

// ----------------------------------------------------------------------
// FILTER FIELDS
// ----------------------------------------------------------------------

export const PROPERTY_OWNER_FILTER_FIELDS = [
  {
    key: 'verificationStatus',
    label: 'Verification',
    type: 'select',
    options: VERIFICATION_STATUS_OPTIONS,
  },
  {
    key: 'payoutStatus',
    label: 'Payout Account',
    type: 'select',
    options: PAYOUT_STATUS_OPTIONS,
  },
  {
    key: 'propertyStatus',
    label: 'Property Status',
    type: 'select',
    options: PROPERTY_STATUS_OPTIONS,
  },
  {
    key: 'qualityScore',
    label: 'Quality Score',
    type: 'select',
    options: QUALITY_SCORE_OPTIONS,
  },
  {
    key: 'city',
    label: 'City',
    type: 'select',
    options: CITY_OPTIONS,
  },
];

// ----------------------------------------------------------------------
// TABLE HEAD
// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  {
    id: 'serial',
    label: '#',
    width: 60,
  },
  {
    id: 'owner',
    label: 'Property Owner',
    width: 280,
  },
  {
    id: 'properties',
    label: 'Properties',
    align: 'center',
    width: 110,
  },
  {
    id: 'performance',
    label: 'Performance',
    width: 150,
  },
  {
    id: 'verificationStatus',
    label: 'Verification',
    width: 150,
  },
  {
    id: 'payoutStatus',
    label: 'Payout Account',
    width: 160,
  },
  {
    id: 'qualityScore',
    label: 'Quality',
    width: 130,
  },
  {
    id: 'earnings',
    label: 'Total Earnings',
    width: 150,
  },
  {
    id: 'lastActive',
    label: 'Last Active',
    width: 130,
  },
  {
    id: '',
    width: 80,
  },
];

// ----------------------------------------------------------------------
// OWNER STATUS COLORS
// ----------------------------------------------------------------------

export const OWNER_STATUS_COLOR = {
  active: 'success',
  suspended: 'warning',
  blocked: 'error',
};

// ----------------------------------------------------------------------
// VERIFICATION COLORS
// ----------------------------------------------------------------------

export const VERIFICATION_STATUS_COLOR = {
  verified: 'success',
  pending: 'warning',
  rejected: 'error',
  changes_requested: 'warning',
  not_started: 'default',
};

// ----------------------------------------------------------------------
// PAYOUT COLORS
// ----------------------------------------------------------------------

export const PAYOUT_STATUS_COLOR = {
  active: 'success',
  pending: 'warning',
  under_review: 'warning',
  restricted: 'error',
  not_configured: 'default',
};

// ----------------------------------------------------------------------
// PROPERTY STATUS COLORS
// ----------------------------------------------------------------------

export const PROPERTY_STATUS_COLOR = {
  approved: 'success',
  pending: 'warning',
  rejected: 'error',
  changes_requested: 'warning',
  unpublished: 'default',
};

// ----------------------------------------------------------------------
// QUALITY COLORS
// ----------------------------------------------------------------------

export const QUALITY_SCORE_COLOR = {
  excellent: 'success',
  good: 'info',
  average: 'warning',
  poor: 'error',
};

// ----------------------------------------------------------------------
// PROPERTY CATEGORIES
// ----------------------------------------------------------------------

export const PROPERTY_CATEGORIES = [
  {
    value: 'apartment',
    label: 'Apartment',
  },
  {
    value: 'house',
    label: 'House',
  },
  {
    value: 'villa',
    label: 'Villa',
  },
  {
    value: 'studio',
    label: 'Studio',
  },
  {
    value: 'townhouse',
    label: 'Townhouse',
  },
  {
    value: 'penthouse',
    label: 'Penthouse',
  },
];

// ----------------------------------------------------------------------
// AMENITY MASTER
// ----------------------------------------------------------------------

export const AMENITY_MASTER = ['Wi-Fi', 'Parking', 'Swimming Pool', 'Air Conditioning', 'Heating', 'Kitchen', 'Washing Machine', 'TV', 'Gym', 'Balcony', 'Garden', 'Pet Friendly'];

// ----------------------------------------------------------------------
// BULK ACTIONS
// ----------------------------------------------------------------------

export const BULK_ACTIONS = [
  {
    value: 'approve',
    label: 'Approve Selected',
    icon: 'solar:check-circle-bold',
  },
  {
    value: 'unpublish',
    label: 'Unpublish Selected',
    icon: 'solar:eye-closed-bold',
  },
  {
    value: 'recategorise',
    label: 'Re-categorise Selected',
    icon: 'solar:tag-bold',
  },
];
