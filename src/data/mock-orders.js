import { MOCK_PRODUCTS } from './mock-products';
import { MOCK_CUSTOMERS } from './mock-customers';

// ----------------------------------------------------------------------
// Seed orders (GET /orders), generated deterministically so dashboards are stable.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 8, 15, 12);
const ORDER_COUNT = 72;

// Small seeded PRNG (mulberry32) — same data on every load
function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = createRandom(2026);
const pick = (list) => list[Math.floor(random() * list.length)];

const statusForAge = (ageDays) => {
  const roll = random();
  if (ageDays < 3) return roll < 0.7 ? 'Pending' : 'Processing';
  if (ageDays < 7) return roll < 0.2 ? 'Pending' : roll < 0.6 ? 'Processing' : 'Shipped';
  if (ageDays < 12) return roll < 0.5 ? 'Shipped' : roll < 0.92 ? 'Delivered' : 'Cancelled';
  return roll < 0.9 ? 'Delivered' : 'Cancelled';
};

const FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const buildTimeline = (status, createdAt) => {
  const start = new Date(createdAt).getTime();
  const notes = {
    Pending: 'Order placed by customer',
    Processing: 'Order confirmed and being packed',
    Shipped: 'Handed over to courier',
    Delivered: 'Delivered to customer',
    Cancelled: 'Order cancelled',
  };
  if (status === 'Cancelled') {
    return [
      { status: 'Pending', date: new Date(start).toISOString(), note: notes.Pending },
      { status: 'Cancelled', date: new Date(start + DAY / 2).toISOString(), note: 'Cancelled on customer request' },
    ];
  }
  return FLOW.slice(0, FLOW.indexOf(status) + 1).map((step, index) => ({
    status: step,
    date: new Date(start + index * 1.5 * DAY).toISOString(),
    note: notes[step],
  }));
};

const activeProducts = MOCK_PRODUCTS.filter((p) => p.status === 'Active');

export const MOCK_ORDERS = Array.from({ length: ORDER_COUNT }, (_, index) => {
  // Skew towards recent months so the sales chart trends upward
  const ageDays = Math.floor(random() ** 1.6 * 175);
  const createdAt = new Date(NOW - ageDays * DAY - Math.floor(random() * DAY)).toISOString();
  // Only customers who had already signed up can place this order
  const eligible = MOCK_CUSTOMERS.filter((c) => new Date(c.createdAt) <= new Date(createdAt));
  const customer = pick(eligible.length ? eligible : MOCK_CUSTOMERS.slice(-1));
  const lineCount = 1 + Math.floor(random() * 3);

  const items = [];
  for (let i = 0; i < lineCount; i += 1) {
    const product = pick(activeProducts);
    if (!items.some((item) => item.productId === product.id)) {
      items.push({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        color: product.colors[0],
        price: product.salePrice ?? product.price,
        quantity: 1 + Math.floor(random() * 2),
      });
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 5000 ? 0 : 250;
  const discount = random() < 0.15 ? Math.round(subtotal * 0.1) : 0;
  const status = statusForAge(ageDays);
  const paymentMethod = random() < 0.78 ? 'COD' : 'Online';
  const paid = paymentMethod === 'Online' || status === 'Delivered';

  return {
    id: `NIC-${1001 + index}`,
    customerId: customer.id,
    customer: { name: customer.name, phone: customer.phone, email: customer.email },
    shipping: {
      method: customer.city === 'Lahore' ? 'standard' : 'nationwide',
      city: customer.city,
      address: customer.addresses[0].address,
    },
    items,
    subtotal,
    discount,
    couponCode: discount ? 'INSAF10' : null,
    shippingFee,
    total: subtotal - discount + shippingFee,
    payment: { method: paymentMethod, status: status === 'Cancelled' && paid ? 'Refunded' : paid ? 'Paid' : 'Unpaid' },
    status,
    notes: random() < 0.2 ? 'Please call before delivery.' : '',
    timeline: buildTimeline(status, createdAt),
    createdAt,
  };
}).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
