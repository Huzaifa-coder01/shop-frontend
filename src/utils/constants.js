// ----------------------------------------------------------------------
// Shop-wide constants for New Insaf Cloth House.
// Keep option lists here so the store, filters and admin forms stay in sync.
// ----------------------------------------------------------------------

export const BRAND = {
  name: 'New Insaf Cloth House',
  shortName: 'New Insaf',
  tagline: 'Grace in Every Thread',
  currency: 'PKR',
  logo: '/logo/nich-logo.svg',
};

export const SEASONS = ['Summer', 'Winter'];

export const SUIT_TYPES = ['2 Piece', '3 Piece'];

export const FABRIC_TYPES = ['Lawn', 'Cotton', 'Chiffon Dupatta', 'Replica', 'Khaddar', 'Linen', 'Reshmi'];

export const FABRICS_BY_SEASON = {
  Summer: ['Lawn', 'Cotton', 'Chiffon Dupatta', 'Replica'],
  Winter: ['Khaddar', 'Linen', 'Reshmi'],
};

export const COLOR_OPTIONS = [
  { name: 'Maroon', hex: '#6B1F2B' },
  { name: 'Ivory', hex: '#F3EAD8' },
  { name: 'Emerald', hex: '#1F5E4B' },
  { name: 'Navy', hex: '#1E2A4A' },
  { name: 'Royal Blue', hex: '#1F4FA8' },
  { name: 'Mustard', hex: '#C9962B' },
  { name: 'Blush Pink', hex: '#E3A9AE' },
  { name: 'Teal', hex: '#23706F' },
  { name: 'Black', hex: '#1F1B1A' },
  { name: 'Sky Blue', hex: '#8DB7D6' },
  { name: 'Mint', hex: '#A7D3BE' },
  { name: 'Rust', hex: '#A4502E' },
  { name: 'Lilac', hex: '#B7A2CF' },
];

export const colorHex = (name) => COLOR_OPTIONS.find((c) => c.name === name)?.hex ?? '#B08D57';

export const PRICE_RANGES = [
  { id: 'under-2000', label: 'Under PKR 2,000', min: 0, max: 1999 },
  { id: '2000-4000', label: 'PKR 2,000 - 4,000', min: 2000, max: 4000 },
  { id: '4000-6000', label: 'PKR 4,000 - 6,000', min: 4001, max: 6000 },
  { id: 'above-6000', label: 'Above PKR 6,000', min: 6001, max: Infinity },
];

export const AVAILABILITY_OPTIONS = [
  { id: 'in-stock', label: 'In Stock' },
  { id: 'out-of-stock', label: 'Out of Stock' },
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'bestselling', label: 'Best Selling' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export const PRODUCT_STATUSES = ['Active', 'Draft'];

// Derived statuses shown in admin (see getProductStatus)
export const PRODUCT_DISPLAY_STATUSES = ['Active', 'Draft', 'Out of Stock', 'Low Stock'];

export const PRODUCT_BADGES = ['New', 'Bestseller', 'Sale', 'Limited Stock'];

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export const PAYMENT_METHODS = [
  { value: 'COD', label: 'Cash on Delivery' },
  { value: 'Online', label: 'Online Payment' },
];

export const PAYMENT_STATUSES = ['Unpaid', 'Paid', 'Refunded'];

export const SHIPPING_METHODS = [
  { value: 'standard', label: 'Standard Delivery', description: 'Within your city · 2-3 working days' },
  { value: 'nationwide', label: 'Nationwide Delivery', description: 'All over Pakistan · 3-5 working days' },
];

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Sukkur',
  'Abbottabad',
];

export const DISCOUNT_TYPES = [
  { value: 'percentage', label: 'Percentage' },
  { value: 'fixed', label: 'Fixed Amount' },
];

export const REVIEW_STATUSES = ['Pending', 'Approved', 'Rejected'];

export const CUSTOMER_STATUSES = ['Active', 'Blocked'];

// Shared semantic colour for every status chip in the app
export const STATUS_COLORS = {
  Active: 'success',
  Draft: 'default',
  'Out of Stock': 'error',
  'Low Stock': 'warning',
  Pending: 'warning',
  Processing: 'info',
  Shipped: 'secondary',
  Delivered: 'success',
  Cancelled: 'error',
  Approved: 'success',
  Rejected: 'error',
  Blocked: 'error',
  Inactive: 'default',
  Paid: 'success',
  Unpaid: 'warning',
  Refunded: 'default',
  Scheduled: 'info',
  Expired: 'default',
};

export const STATUS_ICONS = {
  Active: 'solar:check-circle-bold',
  Draft: 'solar:pen-bold',
  'Out of Stock': 'solar:close-circle-bold',
  'Low Stock': 'solar:danger-triangle-bold',
  Pending: 'solar:clock-circle-bold',
  Processing: 'solar:box-bold',
  Shipped: 'solar:delivery-bold',
  Delivered: 'solar:check-circle-bold',
  Cancelled: 'solar:close-circle-bold',
  Approved: 'solar:check-circle-bold',
  Rejected: 'solar:close-circle-bold',
  Blocked: 'solar:forbidden-circle-bold',
  Inactive: 'solar:pause-circle-bold',
  Paid: 'solar:wallet-money-bold',
  Unpaid: 'solar:wallet-bold',
  Refunded: 'solar:restart-bold',
  Scheduled: 'solar:calendar-bold',
  Expired: 'solar:history-bold',
};
