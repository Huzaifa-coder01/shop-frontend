import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance/Audit Log: dense off,
// sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = true; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Per the SRS glossary: "Comms Template – A reusable push notification or
// in-app announcement template with variable placeholders (e.g. amount,
// group name), managed by an admin." This module is the template
// library (CRUD), not the send/broadcast log — sending a broadcast off an
// Active template is a row/detail action here, not a separate module.
// ----------------------------------------------------------------------

export const TEMPLATE_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'success' },
  { value: 'Draft', label: 'Draft', color: 'warning' },
  { value: 'Archived', label: 'Archived', color: 'default' },
];

export const STATUS_COLOR = {
  Active: 'success',
  Draft: 'warning',
  Archived: 'default',
};

export const CHANNEL_OPTIONS = [
  { value: 'all', label: 'All Channels' },
  { value: 'Push', label: 'Push Notification' },
  { value: 'In-App Announcement', label: 'In-App Announcement' },
];

export const CHANNEL_COLOR = {
  Push: 'info',
  'In-App Announcement': 'secondary',
};

export const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Categories' },
  { value: 'Transactional', label: 'Transactional' },
  { value: 'Marketing', label: 'Marketing' },
  { value: 'System Alert', label: 'System Alert' },
];

// ----------------------------------------------------------------------

export const TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'id', label: 'Template ID', width: 130 },
  { id: 'name', label: 'Name', minWidth: 180 },
  { id: 'channel', label: 'Channel' },
  { id: 'category', label: 'Category' },
  { id: 'status', label: 'Status' },
  { id: 'lastSentAt', label: 'Last Sent' },
  { id: 'updatedAt', label: 'Updated' },
  { id: 'action', label: 'Actions', width: 160 },
];

// ----------------------------------------------------------------------

export const NOTIFICATION_FILTER_FIELDS = [
  createFilterField.status({
    key: 'status',
    label: 'Status',
    options: TEMPLATE_STATUS_OPTIONS,
    showCounts: true,
  }),

  createFilterField.search({
    placeholder: 'Search by Template Name or ID...',
    size: 'small',
  }),

  createFilterField.select({
    key: 'channel',
    label: 'Channel',
    options: CHANNEL_OPTIONS,
    size: 'small',
  }),

  createFilterField.select({
    key: 'category',
    label: 'Category',
    options: CATEGORY_OPTIONS,
    size: 'small',
  }),
];

// Generate default filter values from field definitions
export const DEFAULT_FILTERS = NOTIFICATION_FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

// ----------------------------------------------------------------------

export const TEMPLATE_PLACEHOLDER_REGEX = /{{\s*[\w.]+\s*}}/g;
