import dayjs from 'dayjs';

import { fPKR } from 'src/utils/currency';

export function getCouponState(coupon, now = new Date()) {
  if (!coupon.active) return 'Inactive';
  const today = dayjs(now).format('YYYY-MM-DD');
  if (coupon.startDate && today < coupon.startDate) return 'Scheduled';
  if ((coupon.endDate && today > coupon.endDate) || (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit)) return 'Expired';
  return 'Active';
}

export function getCouponError(coupon, subtotal) {
  if (!coupon) return 'This coupon code is not valid.';
  const state = getCouponState(coupon);
  if (state === 'Scheduled') return 'This coupon is not active yet.';
  if (state !== 'Active') return 'This coupon has expired.';
  if (coupon.minOrder && subtotal < coupon.minOrder) return `Add items worth ${fPKR(coupon.minOrder - subtotal)} more to use this coupon.`;
  return null;
}

export function getCouponDiscount(coupon, subtotal) {
  if (!coupon || getCouponError(coupon, subtotal)) return 0;
  const raw = coupon.type === 'percentage' ? (subtotal * coupon.value) / 100 : coupon.value;
  const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
  return Math.round(Math.min(capped, subtotal));
}

export function getShippingFee({ subtotal, method = 'standard', shipping }) {
  if (!shipping || subtotal <= 0) return 0;
  if (shipping.freeShippingThreshold && subtotal >= shipping.freeShippingThreshold) return 0;
  return method === 'nationwide' ? shipping.nationwideFee : shipping.standardFee;
}

export function calculateTotals({ lines, coupon, shipping, shippingMethod, tax }) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const discount = getCouponDiscount(coupon, subtotal);
  const shippingFee = getShippingFee({ subtotal, method: shippingMethod, shipping });
  const taxAmount = tax?.enabled && !tax.pricesIncludeTax ? Math.round(((subtotal - discount) * tax.rate) / 100) : 0;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  return {
    itemCount,
    subtotal,
    discount,
    shippingFee,
    tax: taxAmount,
    total: Math.max(0, subtotal - discount + shippingFee + taxAmount),
    freeShippingRemaining: shipping?.freeShippingThreshold ? Math.max(0, shipping.freeShippingThreshold - subtotal) : 0,
  };
}
