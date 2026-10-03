import { normalizePhone } from 'src/utils/formatters';

import { calculateTotals } from 'src/features/cart/pricing';
import { getEffectivePrice } from 'src/features/products/product-utils';

import { ApiError, notFound, createId, mockRequest } from './api';

// ----------------------------------------------------------------------
// Orders
// GET /orders · GET /orders/:id · POST /orders (checkout) · PATCH /orders/:id/status
// ----------------------------------------------------------------------

const STATUS_NOTES = {
  Pending: 'Order placed by customer',
  Processing: 'Order confirmed and being packed',
  Shipped: 'Handed over to courier',
  Delivered: 'Delivered to customer',
  Cancelled: 'Order cancelled',
};

const nextOrderId = (orders) => `NIC-${orders.reduce((max, o) => Math.max(max, Number(o.id.replace(/\D/g, '')) || 0), 1000) + 1}`;

function upsertCustomer(db, { fullName, phone, email, city, address }) {
  const existing = db.customers.find((c) => normalizePhone(c.phone) === normalizePhone(phone));
  if (existing) {
    if (existing.status === 'Blocked') throw new ApiError('We are unable to process orders for this phone number. Please contact support.', 403);
    if (!existing.addresses.some((a) => a.address === address && a.city === city)) {
      existing.addresses.push({ id: createId('addr'), label: 'Address', address, city, isDefault: false });
    }
    Object.assign(existing, { email: email || existing.email, city });
    return existing;
  }
  const customer = {
    id: createId('cus'),
    name: fullName,
    phone,
    email,
    city,
    addresses: [{ id: createId('addr'), label: 'Home', address, city, isDefault: true }],
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  db.customers.push(customer);
  return customer;
}

export const orderService = {
  list: () => mockRequest((db) => [...db.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))),

  get: (id) =>
    mockRequest((db) => {
      const order = db.orders.find((o) => o.id === id);
      if (!order) throw notFound('Order');
      return order;
    }),

  /**
   * Checkout. Prices, stock and coupon are re-validated here (server-authoritative).
   * payload: { customer: {...}, shippingMethod, paymentMethod, notes, couponCode, items: [{ productId, quantity, color }] }
   */
  create: (payload) =>
    mockRequest(
      (db) => {
        if (!payload.items?.length) throw new ApiError('Your cart is empty.');

        const lines = payload.items.map((item) => {
          const product = db.products.find((p) => String(p.id) === String(item.productId) && p.status === 'Active');
          if (!product) throw new ApiError('One of the products in your cart is no longer available.', 409);
          if (product.stock < item.quantity) {
            throw new ApiError(product.stock ? `Only ${product.stock} left of "${product.name}".` : `"${product.name}" is out of stock.`, 409);
          }
          return {
            product,
            productId: product.id,
            name: product.name,
            sku: product.sku,
            color: item.color || product.color,
            price: getEffectivePrice(product),
            quantity: item.quantity,
          };
        });

        const coupon = payload.couponCode ? db.coupons.find((c) => c.code === payload.couponCode) : null;
        const totals = calculateTotals({ lines, coupon, shipping: db.settings.shipping, shippingMethod: payload.shippingMethod, tax: db.settings.tax });
        const customer = upsertCustomer(db, payload.customer);
        const now = new Date().toISOString();

        lines.forEach(({ product, quantity }) => {
          product.stock -= quantity;
          product.soldCount = (product.soldCount ?? 0) + quantity;
        });
        if (coupon && totals.discount) coupon.usedCount += 1;

        const order = {
          id: nextOrderId(db.orders),
          customerId: customer.id,
          customer: { name: payload.customer.fullName, phone: payload.customer.phone, email: payload.customer.email },
          shipping: { method: payload.shippingMethod, city: payload.customer.city, address: payload.customer.address },
          items: lines.map(({ product, ...line }) => line),
          subtotal: totals.subtotal,
          discount: totals.discount,
          couponCode: totals.discount ? coupon.code : null,
          shippingFee: totals.shippingFee,
          tax: totals.tax,
          total: totals.total,
          payment: { method: payload.paymentMethod, status: 'Unpaid' },
          status: 'Pending',
          notes: payload.notes ?? '',
          timeline: [{ status: 'Pending', date: now, note: STATUS_NOTES.Pending }],
          createdAt: now,
        };
        db.orders.unshift(order);
        return order;
      },
      { write: true }
    ),

  updateStatus: (id, status, note) =>
    mockRequest(
      (db) => {
        const order = db.orders.find((o) => o.id === id);
        if (!order) throw notFound('Order');
        if (order.status === status) return order;
        if (['Delivered', 'Cancelled'].includes(order.status)) throw new ApiError(`A ${order.status.toLowerCase()} order can't be changed.`, 409);

        // Put stock back when an order is cancelled
        if (status === 'Cancelled') {
          order.items.forEach((item) => {
            const product = db.products.find((p) => String(p.id) === String(item.productId));
            if (product) {
              product.stock += item.quantity;
              product.soldCount = Math.max(0, (product.soldCount ?? 0) - item.quantity);
            }
          });
          if (order.payment.status === 'Paid') order.payment.status = 'Refunded';
        }
        if (status === 'Delivered' && order.payment.method === 'COD') order.payment.status = 'Paid';

        order.status = status;
        order.timeline.push({ status, date: new Date().toISOString(), note: note || STATUS_NOTES[status] });
        return order;
      },
      { write: true }
    ),

  updatePayment: (id, paymentStatus) =>
    mockRequest(
      (db) => {
        const order = db.orders.find((o) => o.id === id);
        if (!order) throw notFound('Order');
        order.payment.status = paymentStatus;
        return order;
      },
      { write: true }
    ),
};
