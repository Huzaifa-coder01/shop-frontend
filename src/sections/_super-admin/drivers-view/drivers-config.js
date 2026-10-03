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
  ownerType: 'all',
  vehicleStatus: 'all',
  driverStatus: 'all',
  complianceStatus: 'all',
  assignmentMode: 'all',
  city: 'all',
};

// ----------------------------------------------------------------------
// CAR OWNER STATUS
// ----------------------------------------------------------------------

export const CAR_OWNER_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Owners & Drivers',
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
// OWNER TYPE
// ----------------------------------------------------------------------

export const OWNER_TYPE_OPTIONS = [
  {
    value: 'all',
    label: 'All Owner Types',
  },
  {
    value: 'fleet',
    label: 'Fleet Operator',
  },
  {
    value: 'individual',
    label: 'Individual Owner',
  },
];

// ----------------------------------------------------------------------
// VEHICLE STATUS
// ----------------------------------------------------------------------

export const VEHICLE_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Vehicle Statuses',
  },
  {
    value: 'active',
    label: 'Active',
  },
  {
    value: 'pending',
    label: 'Pending Approval',
  },
  {
    value: 'changes_requested',
    label: 'Changes Requested',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
  {
    value: 'suspended',
    label: 'Suspended',
  },
  {
    value: 'off_market',
    label: 'Off Market',
  },
];

// ----------------------------------------------------------------------
// DRIVER STATUS
// ----------------------------------------------------------------------

export const DRIVER_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Driver Statuses',
  },
  {
    value: 'active',
    label: 'Active',
  },
  {
    value: 'pending',
    label: 'Pending Approval',
  },
  {
    value: 'suspended',
    label: 'Suspended',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
];

// ----------------------------------------------------------------------
// COMPLIANCE STATUS
// ----------------------------------------------------------------------

export const COMPLIANCE_STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Compliance States',
  },
  {
    value: 'valid',
    label: 'All Documents Valid',
  },
  {
    value: 'expiring_soon',
    label: 'Expiring Within 30 Days',
  },
  {
    value: 'expired',
    label: 'Expired Documents',
  },
  {
    value: 'missing',
    label: 'Missing Documents',
  },
];

// ----------------------------------------------------------------------
// ASSIGNMENT MODE
// ----------------------------------------------------------------------

export const ASSIGNMENT_MODE_OPTIONS = [
  {
    value: 'all',
    label: 'All Assignment Rules',
  },
  {
    value: 'manual',
    label: 'Manual Dispatch',
  },
  {
    value: 'nearest',
    label: 'Nearest Driver',
  },
  {
    value: 'round_robin',
    label: 'Round Robin',
  },
];

// ----------------------------------------------------------------------
// VEHICLE CATEGORY
// ----------------------------------------------------------------------

export const VEHICLE_CATEGORY_OPTIONS = [
  {
    value: 'economy',
    label: 'Economy',
  },
  {
    value: 'comfort',
    label: 'Comfort',
  },
  {
    value: 'xl',
    label: 'XL (6 seats)',
  },
  {
    value: 'luxury',
    label: 'Luxury',
  },
  {
    value: 'van',
    label: 'Van (8 seats)',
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

export const CAR_OWNER_FILTER_FIELDS = [
  {
    key: 'ownerType',
    label: 'Owner Type',
    type: 'select',
    options: OWNER_TYPE_OPTIONS,
  },
  {
    key: 'vehicleStatus',
    label: 'Vehicle Status',
    type: 'select',
    options: VEHICLE_STATUS_OPTIONS,
  },
  {
    key: 'driverStatus',
    label: 'Driver Status',
    type: 'select',
    options: DRIVER_STATUS_OPTIONS,
  },
  {
    key: 'complianceStatus',
    label: 'Compliance',
    type: 'select',
    options: COMPLIANCE_STATUS_OPTIONS,
  },
  {
    key: 'assignmentMode',
    label: 'Assignment Rule',
    type: 'select',
    options: ASSIGNMENT_MODE_OPTIONS,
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
    label: 'Owner / Driver',
    width: 280,
  },
  {
    id: 'fleetSize',
    label: 'Fleet',
    align: 'center',
    width: 110,
  },
  {
    id: 'drivers',
    label: 'Drivers',
    align: 'center',
    width: 110,
  },
  {
    id: 'approvalQueue',
    label: 'Approval Queue',
    width: 150,
  },
  {
    id: 'compliance',
    label: 'Compliance',
    width: 160,
  },
  {
    id: 'performance',
    label: 'Performance',
    width: 150,
  },
  {
    id: 'assignmentMode',
    label: 'Assignment',
    width: 140,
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
// CAR OWNER STATUS COLORS
// ----------------------------------------------------------------------

export const CAR_OWNER_STATUS_COLOR = {
  active: 'success',
  suspended: 'warning',
  blocked: 'error',
};

// ----------------------------------------------------------------------
// VEHICLE STATUS COLORS
// ----------------------------------------------------------------------

export const VEHICLE_STATUS_COLOR = {
  active: 'success',
  pending: 'warning',
  changes_requested: 'warning',
  rejected: 'error',
  suspended: 'error',
  off_market: 'default',
};

// ----------------------------------------------------------------------
// DRIVER STATUS COLORS
// ----------------------------------------------------------------------

export const DRIVER_STATUS_COLOR = {
  active: 'success',
  pending: 'warning',
  suspended: 'error',
  rejected: 'error',
};

// ----------------------------------------------------------------------
// DRIVER ONLINE STATUS COLORS
// ----------------------------------------------------------------------

export const DRIVER_ONLINE_STATUS_COLOR = {
  online: 'success',
  on_trip: 'info',
  offline: 'default',
};

// ----------------------------------------------------------------------
// DOCUMENT STATUS COLORS
// ----------------------------------------------------------------------

export const DOCUMENT_STATUS_COLOR = {
  verified: 'success',
  pending: 'warning',
  rejected: 'error',
  expired: 'error',
};

// ----------------------------------------------------------------------
// COMPLIANCE STATUS COLORS
// ----------------------------------------------------------------------

export const COMPLIANCE_STATUS_COLOR = {
  valid: 'success',
  expiring_soon: 'warning',
  expired: 'error',
  missing: 'default',
};

// ----------------------------------------------------------------------
// MAINTENANCE STATUS COLORS
// ----------------------------------------------------------------------

export const MAINTENANCE_STATUS_COLOR = {
  operational: 'success',
  service_due: 'warning',
  in_service: 'info',
  grounded: 'error',
};

// ----------------------------------------------------------------------
// PRICING REVIEW COLORS
// ----------------------------------------------------------------------

export const PRICING_REVIEW_STATUS_COLOR = {
  approved: 'success',
  pending: 'warning',
  flagged: 'error',
};

// ----------------------------------------------------------------------
// INCIDENT COLORS
// ----------------------------------------------------------------------

export const INCIDENT_TYPE_COLOR = {
  accident: 'error',
  damage: 'warning',
  sos: 'error',
  breakdown: 'info',
};

export const INCIDENT_SEVERITY_COLOR = {
  low: 'success',
  medium: 'warning',
  high: 'error',
  critical: 'error',
};

export const INCIDENT_STATUS_COLOR = {
  open: 'error',
  investigating: 'warning',
  resolved: 'success',
  closed: 'default',
};

// ----------------------------------------------------------------------
// TRIP STATUS COLORS
// ----------------------------------------------------------------------

export const TRIP_STATUS_COLOR = {
  completed: 'success',
  ongoing: 'info',
  cancelled: 'warning',
  disputed: 'error',
};

// ----------------------------------------------------------------------
// OTP EVENT COLORS
// ----------------------------------------------------------------------

export const OTP_EVENT_COLOR = {
  generated: 'info',
  delivered: 'info',
  verified: 'success',
  resent: 'warning',
  failed: 'error',
};

// ----------------------------------------------------------------------
// ASSIGNMENT MODE ICONS
// ----------------------------------------------------------------------

export const ASSIGNMENT_MODE_META = {
  manual: {
    label: 'Manual Dispatch',
    description: 'A dispatcher picks the driver for every trip request.',
    icon: 'solar:hand-stars-bold',
    color: 'info',
  },
  nearest: {
    label: 'Nearest Driver',
    description: 'The closest available driver inside the search radius is offered the trip first.',
    icon: 'solar:map-point-wave-bold',
    color: 'success',
  },
  round_robin: {
    label: 'Round Robin',
    description: 'Trips are shared evenly across available drivers in rotation.',
    icon: 'solar:refresh-circle-bold',
    color: 'warning',
  },
};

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
    value: 'suspend',
    label: 'Suspend Selected',
    icon: 'solar:pause-circle-bold',
  },
  {
    value: 'off_market',
    label: 'Take Off Market',
    icon: 'solar:eye-closed-bold',
  },
];
