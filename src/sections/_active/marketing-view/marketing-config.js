import { createFilterField } from 'src/components/generic-table/table-filter-fields';

// ----------------------------------------------------------------------
// Dense-mode / sorting toggles — matches the convention set by
// Funds/Groups/payments-escrow/Disputes/Compliance/Notifications:
// dense off, sorting off.
// ----------------------------------------------------------------------
export const SHOW_DENSE_TOGGLE = false; // true, false
export const DEFAULT_DENSE = false; // true, false
export const ENABLE_SORTING = false; // true, false

// ----------------------------------------------------------------------
// Marketing is a growth-tooling module rather than a single record type,
// so it is split into six list views, each reached from its own entry in
// the Marketing sidebar sub-menu and each owning one surface admins
// publish to: app home banners, discount codes, the referral programme,
// push campaigns, email campaigns (plus their template library) and paid
// featured-listing slots. Every view is list + form driven so each one
// rewires to its own API later without touching the others.
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
// Shared vocabulary
// ----------------------------------------------------------------------

export const AUDIENCE_SEGMENT_OPTIONS = [
  { value: 'All Users', label: 'All Users', reach: 48200 },
  { value: 'Customers', label: 'Customers', reach: 39400 },
  { value: 'Property Owners', label: 'Property Owners', reach: 4120 },
  { value: 'Car Owners & Drivers', label: 'Car Owners & Drivers', reach: 4680 },
  { value: 'New Signups (30d)', label: 'New Signups (30d)', reach: 3150 },
  { value: 'Inactive (60d)', label: 'Inactive (60d)', reach: 7840 },
  { value: 'High Value Customers', label: 'High Value Customers', reach: 2260 },
  { value: 'Abandoned Bookings', label: 'Abandoned Bookings', reach: 1490 },
];

export const SEGMENT_REACH = AUDIENCE_SEGMENT_OPTIONS.reduce((acc, segment) => {
  acc[segment.value] = segment.reach;
  return acc;
}, {});

export const CAMPAIGN_STATUS_COLOR = {
  Draft: 'default',
  Scheduled: 'info',
  Sending: 'warning',
  Sent: 'success',
  Paused: 'warning',
  Cancelled: 'error',
  Failed: 'error',
};

// ----------------------------------------------------------------------
// 1. Banner & promotion manager
// ----------------------------------------------------------------------

export const BANNER_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'success' },
  { value: 'Scheduled', label: 'Scheduled', color: 'info' },
  { value: 'Paused', label: 'Paused', color: 'warning' },
  { value: 'Expired', label: 'Expired', color: 'default' },
];

export const BANNER_STATUS_COLOR = {
  Active: 'success',
  Scheduled: 'info',
  Paused: 'warning',
  Expired: 'default',
};

export const BANNER_PLACEMENT_OPTIONS = [
  { value: 'all', label: 'All Placements' },
  { value: 'Home Hero Carousel', label: 'Home Hero Carousel' },
  { value: 'Home Mid Strip', label: 'Home Mid Strip' },
  { value: 'Search Results Top', label: 'Search Results Top' },
  { value: 'Property Category Banner', label: 'Property Category Banner' },
  { value: 'Ride Category Banner', label: 'Ride Category Banner' },
];

export const BANNER_LINK_TYPE_OPTIONS = [
  { value: 'Internal Screen', label: 'Internal Screen' },
  { value: 'External URL', label: 'External URL' },
  { value: 'Coupon Code', label: 'Coupon Code' },
  { value: 'No Action', label: 'No Action' },
];

export const BANNER_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'banner', label: 'Banner', minWidth: 260 },
  { id: 'placement', label: 'Placement', minWidth: 180 },
  { id: 'audience', label: 'Audience', minWidth: 160 },
  { id: 'priority', label: 'Priority', width: 110, align: 'center' },
  { id: 'schedule', label: 'Schedule', minWidth: 190 },
  { id: 'performance', label: 'Impressions / CTR', minWidth: 160 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 150 },
];

export const BANNER_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: BANNER_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by banner title or placement...', size: 'small' }),
  createFilterField.select({ key: 'placement', label: 'Placement', options: BANNER_PLACEMENT_OPTIONS, size: 'small' }),
  createFilterField.dateRange({ key: 'dateRange', startLabel: 'Live From', endLabel: 'Live To', size: 'small' }),
];

// ----------------------------------------------------------------------
// 2. Coupon & discount codes
// ----------------------------------------------------------------------

export const COUPON_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'success' },
  { value: 'Scheduled', label: 'Scheduled', color: 'info' },
  { value: 'Exhausted', label: 'Exhausted', color: 'warning' },
  { value: 'Expired', label: 'Expired', color: 'default' },
  { value: 'Disabled', label: 'Disabled', color: 'error' },
];

export const COUPON_STATUS_COLOR = {
  Active: 'success',
  Scheduled: 'info',
  Exhausted: 'warning',
  Expired: 'default',
  Disabled: 'error',
};

export const DISCOUNT_TYPE_OPTIONS = [
  { value: 'Percentage', label: 'Percentage off' },
  { value: 'Fixed Amount', label: 'Fixed amount off' },
  { value: 'Free Service Fee', label: 'Free service fee' },
];

export const COUPON_APPLIES_TO_OPTIONS = [
  { value: 'all', label: 'All Products' },
  { value: 'All Bookings', label: 'All Bookings' },
  { value: 'Property Bookings', label: 'Property Bookings' },
  { value: 'Ride Bookings', label: 'Ride Bookings' },
  { value: 'First Booking Only', label: 'First Booking Only' },
];

export const COUPON_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'code', label: 'Code', minWidth: 170 },
  { id: 'discount', label: 'Discount', minWidth: 150 },
  { id: 'appliesTo', label: 'Applies To', minWidth: 160 },
  { id: 'usage', label: 'Usage / Limit', minWidth: 180 },
  { id: 'perUser', label: 'Per User', width: 100, align: 'center' },
  { id: 'expiry', label: 'Expires', minWidth: 140 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 150 },
];

export const COUPON_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: COUPON_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by code or description...', size: 'small' }),
  createFilterField.select({ key: 'appliesTo', label: 'Applies To', options: COUPON_APPLIES_TO_OPTIONS, size: 'small' }),
  createFilterField.dateRange({ key: 'dateRange', startLabel: 'Expires From', endLabel: 'Expires To', size: 'small' }),
];

// ----------------------------------------------------------------------
// 3. Referral programme configuration
// ----------------------------------------------------------------------

export const REFERRAL_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Active', label: 'Active', color: 'success' },
  { value: 'Paused', label: 'Paused', color: 'warning' },
  { value: 'Draft', label: 'Draft', color: 'default' },
];

export const REFERRAL_STATUS_COLOR = {
  Active: 'success',
  Paused: 'warning',
  Draft: 'default',
};

export const REFERRAL_AUDIENCE_OPTIONS = [
  { value: 'Customers', label: 'Customers' },
  { value: 'Property Owners', label: 'Property Owners' },
  { value: 'Car Owners & Drivers', label: 'Car Owners & Drivers' },
];

export const REFERRAL_REWARD_TYPE_OPTIONS = [
  { value: 'Wallet Credit', label: 'Wallet credit' },
  { value: 'Discount Coupon', label: 'Discount coupon' },
  { value: 'Percentage Discount', label: 'Percentage discount' },
];

export const REFERRAL_TRIGGER_OPTIONS = [
  { value: 'On Signup', label: 'On referee signup' },
  { value: 'On First Booking', label: 'On referee first completed booking' },
  { value: 'On First Payout', label: 'On referee first payout' },
];

export const REFERRAL_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'name', label: 'Programme', minWidth: 230 },
  { id: 'audience', label: 'Audience', minWidth: 180 },
  { id: 'referrerReward', label: 'Referrer Reward', minWidth: 150 },
  { id: 'refereeReward', label: 'Referee Reward', minWidth: 150 },
  { id: 'trigger', label: 'Qualifying Event', minWidth: 220 },
  { id: 'limits', label: 'Cap / Reward Expiry', minWidth: 170 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 150 },
];

export const REFERRAL_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: REFERRAL_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by programme name or audience...', size: 'small' }),
];

// ----------------------------------------------------------------------
// 4. Push notification campaigns
// ----------------------------------------------------------------------

export const PUSH_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Draft', label: 'Draft', color: 'default' },
  { value: 'Scheduled', label: 'Scheduled', color: 'info' },
  { value: 'Sending', label: 'Sending', color: 'warning' },
  { value: 'Sent', label: 'Sent', color: 'success' },
  { value: 'Cancelled', label: 'Cancelled', color: 'error' },
];

export const SEGMENT_FILTER_OPTIONS = [{ value: 'all', label: 'All Segments' }, ...AUDIENCE_SEGMENT_OPTIONS.map((segment) => ({ value: segment.value, label: segment.label }))];

export const PUSH_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'campaign', label: 'Campaign', minWidth: 280 },
  { id: 'segment', label: 'Audience Segment', minWidth: 190 },
  { id: 'reach', label: 'Reach', width: 110, align: 'right' },
  { id: 'schedule', label: 'Send Time', minWidth: 170 },
  { id: 'delivery', label: 'Delivered / Opened', minWidth: 180 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 190 },
];

export const PUSH_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: PUSH_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by campaign name or message...', size: 'small' }),
  createFilterField.select({ key: 'segment', label: 'Segment', options: SEGMENT_FILTER_OPTIONS, size: 'small' }),
  createFilterField.dateRange({ key: 'dateRange', startLabel: 'Send From', endLabel: 'Send To', size: 'small' }),
];

// ----------------------------------------------------------------------
// 5. Email campaigns + template editor
// ----------------------------------------------------------------------

export const EMAIL_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Draft', label: 'Draft', color: 'default' },
  { value: 'Scheduled', label: 'Scheduled', color: 'info' },
  { value: 'Sending', label: 'Sending', color: 'warning' },
  { value: 'Sent', label: 'Sent', color: 'success' },
  { value: 'Cancelled', label: 'Cancelled', color: 'error' },
];

export const EMAIL_TEMPLATE_STATUS_OPTIONS = [
  { value: 'Published', label: 'Published' },
  { value: 'Draft', label: 'Draft' },
  { value: 'Archived', label: 'Archived' },
];

export const EMAIL_TEMPLATE_STATUS_COLOR = {
  Published: 'success',
  Draft: 'warning',
  Archived: 'default',
};

export const EMAIL_TEMPLATE_CATEGORY_OPTIONS = [
  { value: 'Promotional', label: 'Promotional' },
  { value: 'Lifecycle', label: 'Lifecycle' },
  { value: 'Announcement', label: 'Announcement' },
  { value: 'Re-engagement', label: 'Re-engagement' },
];

// Placeholders the sender substitutes per-recipient. Surfaced as insert
// chips in the template editor so admins never have to type them.
export const EMAIL_MERGE_TAGS = [
  { tag: '{{first_name}}', label: 'First name', sample: 'Ayesha' },
  { tag: '{{city}}', label: 'City', sample: 'Manchester' },
  { tag: '{{coupon_code}}', label: 'Coupon code', sample: 'SUMMER25' },
  { tag: '{{booking_count}}', label: 'Booking count', sample: '7' },
  { tag: '{{referral_link}}', label: 'Referral link', sample: 'newinsaf.pk/r/ayesha' },
  { tag: '{{unsubscribe_url}}', label: 'Unsubscribe URL', sample: 'newinsaf.pk/unsubscribe' },
];

export const EMAIL_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'campaign', label: 'Campaign', minWidth: 280 },
  { id: 'template', label: 'Template', minWidth: 180 },
  { id: 'segment', label: 'Audience Segment', minWidth: 180 },
  { id: 'schedule', label: 'Send Time', minWidth: 170 },
  { id: 'engagement', label: 'Open / Click Rate', minWidth: 180 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 190 },
];

export const EMAIL_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: EMAIL_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by campaign name or subject...', size: 'small' }),
  createFilterField.select({ key: 'segment', label: 'Segment', options: SEGMENT_FILTER_OPTIONS, size: 'small' }),
  createFilterField.dateRange({ key: 'dateRange', startLabel: 'Send From', endLabel: 'Send To', size: 'small' }),
];

// ----------------------------------------------------------------------
// 6. Featured listing slots & placement control
// ----------------------------------------------------------------------

export const FEATURED_STATUS_OPTIONS = [
  { value: 'all', label: 'All', color: 'default' },
  { value: 'Occupied', label: 'Occupied', color: 'success' },
  { value: 'Reserved', label: 'Reserved', color: 'info' },
  { value: 'Available', label: 'Available', color: 'warning' },
  { value: 'Expired', label: 'Expired', color: 'default' },
];

export const FEATURED_STATUS_COLOR = {
  Occupied: 'success',
  Reserved: 'info',
  Available: 'warning',
  Expired: 'default',
};

export const FEATURED_SURFACE_OPTIONS = [
  { value: 'all', label: 'All Surfaces' },
  { value: 'Home Featured', label: 'Home Featured' },
  { value: 'Search Results Top', label: 'Search Results Top' },
  { value: 'Property Spotlight', label: 'Property Spotlight' },
  { value: 'Ride Spotlight', label: 'Ride Spotlight' },
];

export const FEATURED_LISTING_TYPE_OPTIONS = [
  { value: 'Property', label: 'Property' },
  { value: 'Vehicle', label: 'Vehicle' },
];

export const FEATURED_TABLE_HEAD = [
  { id: 'sr', label: 'Sr #', minWidth: 60 },
  { id: 'slot', label: 'Slot', minWidth: 170 },
  { id: 'surface', label: 'Surface', minWidth: 180 },
  { id: 'listing', label: 'Listing', minWidth: 260 },
  { id: 'position', label: 'Position', width: 150, align: 'center' },
  { id: 'schedule', label: 'Runs', minWidth: 190 },
  { id: 'price', label: 'Slot Price', width: 120, align: 'right' },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'action', label: 'Actions', width: 150 },
];

export const FEATURED_FILTER_FIELDS = [
  createFilterField.status({ key: 'status', label: 'Status', options: FEATURED_STATUS_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by slot, listing or owner...', size: 'small' }),
  createFilterField.select({ key: 'surface', label: 'Surface', options: FEATURED_SURFACE_OPTIONS, size: 'small' }),
  createFilterField.dateRange({ key: 'dateRange', startLabel: 'Runs From', endLabel: 'Runs To', size: 'small' }),
];

// ----------------------------------------------------------------------
// Each list view derives its own default filter state from its field
// list, the same way the single-table modules build DEFAULT_FILTERS.
// ----------------------------------------------------------------------

export function buildDefaultFilters(filterFields) {
  return filterFields.reduce((acc, field) => {
    acc[field.key] = field.defaultValue;
    return acc;
  }, {});
}
