import { AmountRangeFilter } from 'src/components/generic-table/amount-range-filter';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { GROUPS_DUMMY_DATA } from 'src/sections/_super-admin/groups-view/mocks/mock-data';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;

export const ENABLE_SORTING = false;

export const FUND_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'warning' },
  { value: 'Completed', label: 'Completed', color: 'success' },
  { value: 'Cancelled', label: 'Cancelled', color: 'default' },
];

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

export const MODE_OPTIONS = [
  { value: 'all', label: 'All Modes' },
  { value: 'Instant', label: 'Instant' },
  { value: 'Fund', label: 'Fund' },
];

export const MODE_COLOR = {
  Instant: 'info',
  Fund: 'secondary',
};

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

export const DEFAULT_FILTERS = FUND_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

export function getProgressPercent(fund) {
  if (!fund.goalAmount) return 0;
  return Math.min(100, Math.round((fund.currentAmount / fund.goalAmount) * 100));
}

export function getStillNeeded(fund) {
  return Math.max(0, fund.goalAmount - fund.currentAmount);
}

export function getGroupByName(groupName) {
  return GROUPS_DUMMY_DATA.find((group) => group.name === groupName) || null;
}
