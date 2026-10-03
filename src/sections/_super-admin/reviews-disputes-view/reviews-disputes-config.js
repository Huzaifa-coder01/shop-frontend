import { createFilterField } from 'src/components/generic-table/table-filter-fields';

export const SHOW_DENSE_TOGGLE = false;
export const DEFAULT_DENSE = true;
export const ENABLE_SORTING = false;

export const REVIEW_MODERATION_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Pending', label: 'Pending', color: 'warning' },
  { value: 'Needs Edit', label: 'Needs Edit', color: 'info' },
  { value: 'Approved', label: 'Approved', color: 'success' },
  { value: 'Rejected', label: 'Rejected', color: 'error' },
  { value: 'Unpublished', label: 'Unpublished', color: 'default' },
  { value: 'Escalated', label: 'Escalated', color: 'secondary' },
];

export const STATUS_COLOR = {
  Pending: 'warning',
  'Needs Edit': 'info',
  Approved: 'success',
  Rejected: 'error',
  Unpublished: 'default',
  Escalated: 'secondary',
};

export const REPORT_REASON_OPTIONS = [
  { value: 'all', label: 'All Categories' },
  { value: 'Inaccurate Details', label: 'Inaccurate Details' },
  { value: 'Spam or Promotional', label: 'Spam or Promotional' },
  { value: 'Harassment', label: 'Harassment' },
  { value: 'Fake Review', label: 'Fake Review' },
  { value: 'Counterfeit Purchase', label: 'Counterfeit Purchase' },
];

export const TYPE_COLOR = {
  'Inaccurate Details': 'secondary',
  'Spam or Promotional': 'warning',
  Harassment: 'error',
  'Fake Review': 'info',
  'Counterfeit Purchase': 'success',
};

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Review ID', width: 150 },
  { id: 'product', label: 'Product', width: 180 },
  { id: 'reviewer', label: 'Reviewer', width: 150 },
  { id: 'rating', label: 'Rating', width: 110 },
  { id: 'type', label: 'Reason Category' },
  { id: 'status', label: 'Moderation Status' },
  { id: 'updatedAt', label: 'Last Action' },
  { id: 'moderationDueAt', label: 'Due By' },
  { id: 'assignedTo', label: 'Assigned To' },
  { id: 'action', label: 'Actions', width: 160 },
];

export const REVIEW_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: REVIEW_MODERATION_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by review ID, product, or reviewer...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'type',
    label: 'Reason Category',
    options: REPORT_REASON_OPTIONS,
    size: 'small',
  }),

  createFilterField.dateRange({
    key: 'dateRange',
    startLabel: 'Submitted From',
    endLabel: 'Submitted To',
    size: 'small',
  }),
];

export const DEFAULT_FILTERS = REVIEW_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

export function isReviewDueOverdue(item) {
  if (!['Pending', 'Needs Edit', 'Escalated'].includes(item.status)) return false;
  if (!item.moderationDueAt) return false;
  return new Date(item.moderationDueAt).getTime() < Date.now();
}
