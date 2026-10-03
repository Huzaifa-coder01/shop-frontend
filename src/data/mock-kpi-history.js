// ----------------------------------------------------------------------
// Last month's closing snapshot (GET /reports/snapshots/latest).
// Used for KPI trend chips on metrics that have no event history
// (stock levels, coupon counts, averages). Trends for sales, orders and
// customers are calculated from the order/customer dates instead.
// ----------------------------------------------------------------------

export const MOCK_KPI_SNAPSHOT = {
  takenAt: '2026-08-31T23:59:00.000Z',
  pendingOrders: 5,
  lowStock: 8,
  activeProducts: 15,
  draftProducts: 2,
  stockValue: 2150000,
  repeatCustomers: 11,
  averageLifetimeSpend: 39800,
  activeCoupons: 1,
  scheduledCoupons: 2,
  couponRedemptions: 812,
};
