import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { DATE_FORMAT_PRESETS } from 'src/utils/date-formatter';

// ----------------------------------------------------------------------
// Dense-mode behavior. Toggle these two independently when copying this
// module: SHOW_DENSE_TOGGLE controls whether the "Dense" switch renders
// next to pagination at all, DEFAULT_DENSE controls the initial state.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false

// ----------------------------------------------------------------------
// Column sorting. Set to false for modules where the API result order
// should be shown as-is (e.g. already sorted, or sorting doesn't apply).
// ----------------------------------------------------------------------
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------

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

  // createFilterField.select({
  //   key: 'timePeriod',
  //   label: 'Time Period',
  //   options: TIME_PERIOD_OPTIONS,
  //   defaultValue: 'all',
  // }),

  // createFilterField.select({
  //   key: 'transactionType',
  //   label: 'Transaction Type',
  //   options: [
  //     { value: 'all', label: 'All Types' },
  //     { value: 'credit', label: 'Credit' },
  //     { value: 'debit', label: 'Debit' },
  //   ],
  // }),

  // // Date Range filter
  // createFilterField.dateRange({
  //   key: 'dateRange',
  //   startLabel: 'Start Date',
  //   endLabel: 'End Date',
  //   displayFormat: DATE_FORMAT_PRESETS.UK, // Shows in chips: "05/12/2025"
  //   apiFormat: DATE_FORMAT_PRESETS.ISO, // Sends to API: "2025-12-05"
  //   outputFormat: 'flat',
  // }),

  // // Single date filter
  // createFilterField.date({
  //   key: 'date',
  //   label: 'Created Date',
  //   placeholder: 'Select date',
  //   displayFormat: DATE_FORMAT_PRESETS.UK, // Shows in chips: "05/12/2025" (DD/MM/YYYY)
  //   apiFormat: DATE_FORMAT_PRESETS.ISO, // Sends to API: "2025-12-05"
  // }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = SAMPLE_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});
