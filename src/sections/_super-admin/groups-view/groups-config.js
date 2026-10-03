import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { DATE_FORMAT_PRESETS } from 'src/utils/date-formatter';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;

export const ENABLE_SORTING = false;

export const SAMPLE_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'inactive', label: 'Inactive', color: 'error' },
];

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr#', width: 80 },
  { id: 'name', label: 'Group' },
  { id: 'description', label: 'Description' },
  { id: 'admin', label: 'Admin' },
  { id: 'membersCount', label: 'Members' },
  { id: 'status', label: 'Status' },
  { id: 'createdAt', label: 'Created Date' },
  { id: 'action', label: 'Action', width: 100, align: 'center' },
];

export const TIME_PERIOD_OPTIONS = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'custom', label: 'Custom Range' },
];

export const SAMPLE_FILTER_FIELDS = [
  createFilterField.status({
    options: SAMPLE_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by group name, description, or admin...',
  }),
];

export const DEFAULT_FILTERS = SAMPLE_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
