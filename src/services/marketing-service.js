import { getCouponState, getCouponError } from 'src/features/cart/pricing';

import { couponBaseService } from './catalog-service';
import { percentChange } from './kpi-utils';
import { ApiError, notFound, createId, mockRequest } from './api';

// ----------------------------------------------------------------------
// Coupons  — GET/POST/PUT/DELETE /coupons, POST /coupons/validate
// ----------------------------------------------------------------------

const normalizeCode = (code = '') => code.trim().toUpperCase();

const assertUniqueCode = (coupons, code, ignoreId) => {
  if (coupons.some((c) => c.code === code && c.id !== ignoreId)) throw new ApiError(`Coupon "${code}" already exists.`, 409);
};

export const couponService = {
  ...couponBaseService,

  /** KPI cards for the coupons page (GET /coupons/summary) */
  summary: () =>
    mockRequest((db) => {
      const states = db.coupons.map((c) => getCouponState(c));
      const active = states.filter((s) => s === 'Active').length;
      const scheduled = states.filter((s) => s === 'Scheduled').length;
      const redemptions = db.coupons.reduce((s, c) => s + (c.usedCount ?? 0), 0);
      const snapshot = db.kpiSnapshot ?? {};
      return {
        active,
        activeChange: percentChange(active, snapshot.activeCoupons),
        scheduled,
        scheduledChange: percentChange(scheduled, snapshot.scheduledCoupons),
        redemptions,
        redemptionsChange: percentChange(redemptions, snapshot.couponRedemptions),
      };
    }),

  create: (data) =>
    mockRequest(
      (db) => {
        const coupon = { usedCount: 0, ...data, id: createId('cpn'), code: normalizeCode(data.code) };
        assertUniqueCode(db.coupons, coupon.code);
        db.coupons.push(coupon);
        return coupon;
      },
      { write: true }
    ),

  update: (id, data) =>
    mockRequest(
      (db) => {
        const index = db.coupons.findIndex((c) => c.id === id);
        if (index < 0) throw notFound('Coupon');
        const code = normalizeCode(data.code ?? db.coupons[index].code);
        assertUniqueCode(db.coupons, code, id);
        db.coupons[index] = { ...db.coupons[index], ...data, code, id };
        return db.coupons[index];
      },
      { write: true }
    ),

  validate: ({ code, subtotal }) =>
    mockRequest((db) => {
      const coupon = db.coupons.find((c) => c.code === normalizeCode(code));
      const error = getCouponError(coupon, subtotal);
      if (error) throw new ApiError(error, 422);
      return coupon;
    }),
};

// ----------------------------------------------------------------------
// Reviews — GET /reviews?productId=&status= · POST /reviews · PATCH /reviews/:id · DELETE /reviews/:id
// ----------------------------------------------------------------------

export const reviewService = {
  list: ({ productId, status } = {}) =>
    mockRequest((db) =>
      db.reviews
        .filter((r) => (productId == null || String(r.productId) === String(productId)) && (!status || r.status === status))
        .map((r) => ({ ...r, productName: db.products.find((p) => String(p.id) === String(r.productId))?.name ?? 'Deleted product' }))
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    ),

  create: (data) =>
    mockRequest(
      (db) => {
        const review = { ...data, id: createId('rev'), date: new Date().toISOString(), status: 'Pending' };
        db.reviews.unshift(review);
        return review;
      },
      { write: true }
    ),

  setStatus: (ids, status) =>
    mockRequest(
      (db) => {
        const idSet = new Set([].concat(ids));
        if (![...idSet].every((id) => db.reviews.some((r) => r.id === id))) throw notFound('Review');
        db.reviews = db.reviews.map((r) => (idSet.has(r.id) ? { ...r, status } : r));
        return { updated: idSet.size };
      },
      { write: true }
    ),

  remove: (ids) =>
    mockRequest(
      (db) => {
        const idSet = new Set([].concat(ids));
        db.reviews = db.reviews.filter((r) => !idSet.has(r.id));
        return { removed: idSet.size };
      },
      { write: true }
    ),
};

// ----------------------------------------------------------------------
// Customer messages — GET /messages · PATCH /messages/:id
// ----------------------------------------------------------------------

export const messageService = {
  list: () => mockRequest((db) => [...db.messages].sort((a, b) => new Date(b.date) - new Date(a.date))),

  markRead: (id) =>
    mockRequest(
      (db) => {
        db.messages = db.messages.map((m) => (m.id === id ? { ...m, read: true } : m));
        return { id };
      },
      { write: true }
    ),

  // Newsletter sign-ups are stored alongside messages for now
  subscribe: (email) =>
    mockRequest(
      (db) => {
        db.messages.unshift({ id: createId('msg'), name: email, channel: 'Newsletter', message: 'Subscribed to the newsletter', date: new Date().toISOString(), read: false });
        return { email };
      },
      { write: true }
    ),
};
