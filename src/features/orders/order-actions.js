// ----------------------------------------------------------------------
// Allowed status transitions and the admin action that performs each one.
// ----------------------------------------------------------------------

export const ORDER_ACTIONS = {
  confirm: { label: 'Confirm Order', status: 'Processing', icon: 'solar:check-read-bold', color: 'primary' },
  process: { label: 'Mark Processing', status: 'Processing', icon: 'solar:box-bold', color: 'info' },
  ship: { label: 'Mark Shipped', status: 'Shipped', icon: 'solar:delivery-bold', color: 'secondary' },
  deliver: { label: 'Mark Delivered', status: 'Delivered', icon: 'solar:check-circle-bold', color: 'success' },
  cancel: { label: 'Cancel Order', status: 'Cancelled', icon: 'solar:close-circle-bold', color: 'error' },
};

const FLOW = {
  Pending: ['confirm', 'cancel'],
  Processing: ['ship', 'cancel'],
  Shipped: ['deliver'],
  Delivered: [],
  Cancelled: [],
};

export const getOrderActions = (status) => (FLOW[status] ?? []).map((key) => ({ key, ...ORDER_ACTIONS[key] }));

export const isFinalStatus = (status) => !FLOW[status]?.length;

export const itemCount = (order) => order.items.reduce((sum, item) => sum + item.quantity, 0);
