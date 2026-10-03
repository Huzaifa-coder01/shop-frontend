import dayjs from 'dayjs';

import { notFound, mockRequest } from './api';
import { totalGrowth, createdBetween, percentChange } from './kpi-utils';

// ----------------------------------------------------------------------
// Customers — GET /customers · GET /customers/:id · PATCH /customers/:id
// Order statistics are aggregated from orders (cancelled orders excluded from spend).
// ----------------------------------------------------------------------

function withStats(customer, orders) {
  const own = orders.filter((o) => o.customerId === customer.id);
  const valid = own.filter((o) => o.status !== 'Cancelled');
  const lastOrder = own.reduce((latest, o) => (!latest || o.createdAt > latest ? o.createdAt : latest), null);
  return {
    ...customer,
    orderCount: own.length,
    totalSpent: valid.reduce((sum, o) => sum + o.total, 0),
    lastOrderAt: lastOrder,
  };
}

export const customerService = {
  /** KPI cards for the customers page (GET /customers/summary) */
  summary: () =>
    mockRequest((db) => {
      const customers = db.customers.map((c) => withStats(c, db.orders));
      const repeat = customers.filter((c) => c.orderCount > 1).length;
      const averageSpend = customers.length ? Math.round(customers.reduce((s, c) => s + c.totalSpent, 0) / customers.length) : 0;
      const monthStart = dayjs().startOf('month');
      const newThisMonth = createdBetween(db.customers, monthStart, dayjs()).length;
      const newLastMonth = createdBetween(db.customers, monthStart.subtract(1, 'month'), monthStart).length;
      const snapshot = db.kpiSnapshot ?? {};

      return {
        total: customers.length,
        totalChange: totalGrowth(db.customers, 30),
        repeat,
        repeatChange: percentChange(repeat, snapshot.repeatCustomers),
        newThisMonth,
        newThisMonthChange: percentChange(newThisMonth, newLastMonth),
        averageSpend,
        averageSpendChange: percentChange(averageSpend, snapshot.averageLifetimeSpend),
      };
    }),

  list: () => mockRequest((db) => db.customers.map((c) => withStats(c, db.orders))),

  get: (id) =>
    mockRequest((db) => {
      const customer = db.customers.find((c) => c.id === id);
      if (!customer) throw notFound('Customer');
      return {
        ...withStats(customer, db.orders),
        orders: db.orders.filter((o) => o.customerId === id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
      };
    }),

  update: (id, data) =>
    mockRequest(
      (db) => {
        const index = db.customers.findIndex((c) => c.id === id);
        if (index < 0) throw notFound('Customer');
        db.customers[index] = { ...db.customers[index], ...data, id };
        return withStats(db.customers[index], db.orders);
      },
      { write: true }
    ),
};
