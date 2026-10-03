import dayjs from 'dayjs';

import { isLowStock } from 'src/features/products/product-utils';

import { mockRequest } from './api';
import { totalGrowth, createdBetween, percentChange } from './kpi-utils';

// ----------------------------------------------------------------------
// Analytics — GET /reports/dashboard · GET /reports?days=
// Computed from orders & products; a real backend would aggregate server-side.
// ----------------------------------------------------------------------

const isCounted = (order) => order.status !== 'Cancelled';
const sum = (list, fn) => list.reduce((total, item) => total + fn(item), 0);

function rankBy(entries, limit = 5) {
  return Object.values(entries)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}

function aggregateItems(db, orders) {
  const productMap = new Map(db.products.map((p) => [String(p.id), p]));
  const collectionNames = new Map(db.collections.map((c) => [c.id, c.name]));
  const products = {};
  const collections = {};
  const fabrics = {};

  orders.forEach((order) => {
    order.items.forEach((item) => {
      const product = productMap.get(String(item.productId));
      const revenue = item.price * item.quantity;

      const key = String(item.productId);
      products[key] ??= { id: item.productId, name: item.name, sku: item.sku, units: 0, revenue: 0, artwork: product?.artwork, images: product?.images ?? [] };
      products[key].units += item.quantity;
      products[key].revenue += revenue;

      const collectionName = collectionNames.get(product?.collection) ?? 'Uncategorised';
      collections[collectionName] ??= { name: collectionName, units: 0, revenue: 0 };
      collections[collectionName].units += item.quantity;
      collections[collectionName].revenue += revenue;

      const fabric = product?.fabricType ?? 'Other';
      fabrics[fabric] ??= { name: fabric, units: 0, revenue: 0 };
      fabrics[fabric].units += item.quantity;
      fabrics[fabric].revenue += revenue;
    });
  });

  return { products, collections, fabrics };
}

function monthlySeries(orders, months) {
  const buckets = Array.from({ length: months }, (_, index) => {
    const month = dayjs().subtract(months - 1 - index, 'month');
    return { key: month.format('YYYY-MM'), label: month.format('MMM'), revenue: 0, orders: 0 };
  });
  const lookup = new Map(buckets.map((b) => [b.key, b]));
  orders.forEach((order) => {
    const bucket = lookup.get(dayjs(order.createdAt).format('YYYY-MM'));
    if (bucket) {
      bucket.revenue += order.total;
      bucket.orders += 1;
    }
  });
  return buckets;
}

function dailySeries(orders, days) {
  const bucketSize = days > 45 ? 7 : 1;
  const count = Math.ceil(days / bucketSize);
  const start = dayjs()
    .startOf('day')
    .subtract(count * bucketSize - 1, 'day');
  const buckets = Array.from({ length: count }, (_, index) => {
    const from = start.add(index * bucketSize, 'day');
    return { label: from.format(bucketSize === 1 ? 'DD MMM' : '[Wk] DD MMM'), revenue: 0, orders: 0 };
  });
  orders.forEach((order) => {
    const index = Math.floor(dayjs(order.createdAt).diff(start, 'day') / bucketSize);
    if (index >= 0 && index < count) {
      buckets[index].revenue += order.total;
      buckets[index].orders += 1;
    }
  });
  return buckets;
}

export const reportService = {
  getDashboard: () =>
    mockRequest((db) => {
      const counted = db.orders.filter(isCounted);
      const since = (days) => dayjs().subtract(days, 'day');
      const inWindow = (order, from, to) => dayjs(order.createdAt).isAfter(from) && !dayjs(order.createdAt).isAfter(to);
      const last30 = counted.filter((o) => inWindow(o, since(30), dayjs()));
      const prev30 = counted.filter((o) => inWindow(o, since(60), since(30)));
      const { collections } = aggregateItems(db, counted);

      return {
        kpis: {
          totalSales: sum(counted, (o) => o.total),
          totalOrders: db.orders.length,
          totalProducts: db.products.length,
          totalCustomers: db.customers.length,
          pendingOrders: db.orders.filter((o) => o.status === 'Pending').length,
          lowStock: db.products.filter((p) => p.stock <= 0 || isLowStock(p)).length,
          salesChange: percentChange(
            sum(last30, (o) => o.total),
            sum(prev30, (o) => o.total)
          ),
          ordersChange: percentChange(last30.length, prev30.length),
          productsChange: totalGrowth(db.products, 30),
          customersChange: totalGrowth(db.customers, 30),
          pendingChange: percentChange(db.orders.filter((o) => o.status === 'Pending').length, db.kpiSnapshot?.pendingOrders),
          lowStockChange: percentChange(db.products.filter((p) => p.stock <= 0 || isLowStock(p)).length, db.kpiSnapshot?.lowStock),
        },
        salesByMonth: monthlySeries(counted, 6),
        recentOrders: [...db.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6),
        topCollections: rankBy(collections, 5),
        lowStockProducts: db.products
          .filter((p) => p.status === 'Active' && (p.stock <= 0 || isLowStock(p)))
          .sort((a, b) => a.stock - b.stock)
          .slice(0, 6),
      };
    }),

  /** days: 7 | 30 | 90 | 180 | 0 (all time) */
  getReport: ({ days = 30 } = {}) =>
    mockRequest((db) => {
      const from = days ? dayjs().subtract(days, 'day') : null;
      const inRange = db.orders.filter((o) => !from || dayjs(o.createdAt).isAfter(from));
      const counted = inRange.filter(isCounted);
      const revenue = sum(counted, (o) => o.total);
      const { products, collections, fabrics } = aggregateItems(db, counted);

      // Same-length window just before this one, for trend chips
      const prevFrom = days ? dayjs().subtract(days * 2, 'day') : null;
      const prevCounted = days ? createdBetween(db.orders, prevFrom, from).filter(isCounted) : [];
      const prevRevenue = sum(prevCounted, (o) => o.total);
      const units = (list) => sum(list, (o) => sum(o.items, (i) => i.quantity));
      const snapshot = db.kpiSnapshot ?? {};

      const customers = {};
      counted.forEach((o) => {
        customers[o.customerId] ??= { id: o.customerId, name: o.customer.name, city: o.shipping.city, orders: 0, revenue: 0 };
        customers[o.customerId].orders += 1;
        customers[o.customerId].revenue += o.total;
      });

      const countBy = (list, fn) =>
        Object.entries(
          list.reduce((acc, item) => {
            const key = fn(item);
            acc[key] = (acc[key] ?? 0) + 1;
            return acc;
          }, {})
        ).map(([label, value]) => ({ label, value }));

      return {
        summary: {
          revenue,
          orders: inRange.length,
          completedOrders: counted.length,
          averageOrderValue: counted.length ? Math.round(revenue / counted.length) : 0,
          unitsSold: sum(counted, (o) => sum(o.items, (i) => i.quantity)),
          newCustomers: db.customers.filter((c) => !from || dayjs(c.createdAt).isAfter(from)).length,
          cancelledOrders: inRange.length - counted.length,
          discounts: sum(counted, (o) => o.discount),
          // undefined when comparing "all time" (no previous period)
          revenueChange: percentChange(revenue, prevRevenue),
          ordersChange: percentChange(counted.length, prevCounted.length),
          averageOrderValueChange: percentChange(counted.length ? revenue / counted.length : 0, prevCounted.length ? prevRevenue / prevCounted.length : 0),
          unitsSoldChange: percentChange(units(counted), units(prevCounted)),
          newCustomersChange: days ? percentChange(createdBetween(db.customers, from, dayjs()).length, createdBetween(db.customers, prevFrom, from).length) : undefined,
        },
        series: days && days <= 90 ? dailySeries(counted, days) : monthlySeries(counted, days ? Math.ceil(days / 30) : 9),
        statusBreakdown: countBy(inRange, (o) => o.status),
        paymentBreakdown: countBy(inRange, (o) => (o.payment.method === 'COD' ? 'Cash on Delivery' : 'Online Payment')),
        cityBreakdown: countBy(counted, (o) => o.shipping.city)
          .sort((a, b) => b.value - a.value)
          .slice(0, 6),
        topProducts: rankBy(products, 8),
        topCollections: rankBy(collections, 6),
        topFabrics: rankBy(fabrics, 7),
        topCustomers: rankBy(customers, 6),
        inventory: {
          active: db.products.filter((p) => p.status === 'Active').length,
          draft: db.products.filter((p) => p.status === 'Draft').length,
          outOfStock: db.products.filter((p) => p.stock <= 0).length,
          lowStock: db.products.filter(isLowStock).length,
          stockValue: sum(db.products, (p) => p.stock * p.price),
          activeChange: percentChange(db.products.filter((p) => p.status === 'Active').length, snapshot.activeProducts),
          draftChange: percentChange(db.products.filter((p) => p.status === 'Draft').length, snapshot.draftProducts),
          lowStockChange: percentChange(db.products.filter((p) => p.stock <= 0 || isLowStock(p)).length, snapshot.lowStock),
          stockValueChange: percentChange(
            sum(db.products, (p) => p.stock * p.price),
            snapshot.stockValue
          ),
        },
      };
    }),
};
