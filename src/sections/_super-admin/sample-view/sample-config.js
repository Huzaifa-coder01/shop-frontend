import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { DATE_FORMAT_PRESETS } from 'src/utils/date-formatter';

export const SHOW_DENSE_TOGGLE = true;
export const DEFAULT_DENSE = false;

export const ENABLE_SORTING = false;

export const SAMPLE_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'inactive', label: 'Inactive', color: 'error' },
];

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr#', width: 80 },
  { id: 'name', label: 'Name' },
  { id: 'balance', label: 'Balance' },
  { id: 'createdAt', label: 'Created At' },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Action', width: 100 },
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
    placeholder: 'Search samples...',
  }),

  createFilterField.select({
    key: 'timePeriod',
    label: 'Time Period',
    options: TIME_PERIOD_OPTIONS,
    defaultValue: 'all',
  }),

  createFilterField.select({
    key: 'transactionType',
    label: 'Transaction Type',
    options: [
      { value: 'all', label: 'All Types' },
      { value: 'credit', label: 'Credit' },
      { value: 'debit', label: 'Debit' },
    ],
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Start Date',
    endLabel: 'End Date',
    displayFormat: DATE_FORMAT_PRESETS.UK,
    apiFormat: DATE_FORMAT_PRESETS.ISO,
    outputFormat: 'flat',
  }),

  createFilterField.date({
    key: 'date',
    label: 'Created Date',
    placeholder: 'Select date',
    displayFormat: DATE_FORMAT_PRESETS.UK,
    apiFormat: DATE_FORMAT_PRESETS.ISO,
  }),
];

export const DEFAULT_FILTERS = SAMPLE_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
