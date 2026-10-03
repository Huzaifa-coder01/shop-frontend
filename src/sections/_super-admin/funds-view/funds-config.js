import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { GROUPS_DUMMY_DATA } from 'src/sections/_super-admin/groups-view/mocks/mock-data';

// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false

// ----------------------------------------------------------------------
// Column sorting. Kept off for now, matching the rest of the admin
// panel's tables (Transactions, Virtual Cards, Groups, Users all show
// mock/API order as-is rather than exposing header sorting).
// ----------------------------------------------------------------------
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------

export const FUND_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'warning' },
  { value: 'Completed', label: 'Completed', color: 'success' },
  { value: 'Cancelled', label: 'Cancelled', color: 'default' },
];

// Colour coding used consistently for the Status badge everywhere it
// appears (table row, detail modal header).
export const STATUS_COLOR = {
  Active: 'warning',
  Completed: 'success',
  Cancelled: 'default',
};

export const FUND_REQUEST_STATUS_COLOR = {
  Sent: 'info',
  Fulfilled: 'success',
  Expired: 'default',
};

// Per the SRS glossary: "Request" is an Instant Mode collection, "Fund"
// is a Fund Mode shared savings goal. A record here can be either — Fund
// Mode when it has follow-up Fund Requests as it goes (ongoing goal),
// Instant Mode when it was a single collection with no follow-ups.
export const MODE_OPTIONS = [
  { value: 'all', label: 'All Modes' },
  { value: 'Instant', label: 'Instant' },
  { value: 'Fund', label: 'Fund' },
];

export const MODE_COLOR = {
  Instant: 'info',
  Fund: 'secondary',
};

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Fund ID', width: 140 },
  { id: 'name', label: 'Fund Name', minWidth: 160 },
  { id: 'groupName', label: 'Group' },
  { id: 'mode', label: 'Mode' },
  { id: 'goalAmount', label: 'Goal Amount', align: 'right' },
  { id: 'currentAmount', label: 'Current Amount', align: 'right' },
  { id: 'activeBalance', label: 'Active Balance', align: 'right' },
  { id: 'progress', label: '% Progress', minWidth: 160 },
  { id: 'stillNeeded', label: 'Still Needed', align: 'right' },
  { id: 'contributorsCount', label: 'Contributors', minWidth: 120 },
  { id: 'status', label: 'Status' },
  { id: 'createdAt', label: 'Created' },
  { id: 'action', label: 'Actions', width: 130 },
];

// ----------------------------------------------------------------------
// Only 3 statuses exist, so — unlike Transactions/Virtual Cards, which
// have a separate `type` dimension for tabs — status itself renders as
// tabs here (matches the single-status-dimension convention used by the
// Groups/Users modules).
// ----------------------------------------------------------------------

export const FUND_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: FUND_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Fund Name or Group...',
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Created From',
    endLabel: 'Created To',
    size: 'small',
  }),

  createFilterField.custom({
    key: 'amountRange',
    label: 'Goal Amount Range',
    defaultValue: { min: '', max: '' },
    component: AmountRangeFilter,
    size: 'small',
    formatter: (value) => `£${value?.min || 0} - £${value?.max || '∞'}`,
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = FUND_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

export function getProgressPercent(fund) {
  if (!fund.goalAmount) return 0;
  return Math.min(100, Math.round((fund.currentAmount / fund.goalAmount) * 100));
}

export function getStillNeeded(fund) {
  return Math.max(0, fund.goalAmount - fund.currentAmount);
}

// Groups share the same name strings across the admin panel's mock
// datasets, so a fund's group members can be looked up directly from the
// Groups module's mock data rather than duplicating a member list here.
export function getGroupByName(groupName) {
  return GROUPS_DUMMY_DATA.find((group) => group.name === groupName) || null;
}
