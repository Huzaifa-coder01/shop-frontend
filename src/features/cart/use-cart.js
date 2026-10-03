import { useMemo, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { toast } from 'src/components/snackbar';

import { useGetProductsQuery, useGetSettingsQuery } from 'src/store/Reducer/shop-api';
import {
  addToCart,
  clearCart,
  pruneCart,
  selectCart,
  applyCoupon,
  removeCoupon,
  removeFromCart,
  updateQuantity,
  openCartDrawer,
  setShippingMethod,
} from 'src/store/slices/cart-slice';

import { getCouponError, calculateTotals } from './pricing';
import { getEffectivePrice } from '../products/product-utils';

// ----------------------------------------------------------------------

/** Lightweight: no data subscriptions — safe to use inside every product card */
export function useCartActions() {
  const dispatch = useDispatch();

  const add = useCallback(
    (product, { quantity = 1, color, silent = false } = {}) => {
      if (product.stock <= 0) {
        toast.error(`${product.name} is out of stock`);
        return;
      }
      dispatch(addToCart({ productId: product.id, color: color ?? product.color, quantity, maxQuantity: product.stock }));
      // Show the mini cart so shoppers see what they added and can check out quickly
      if (!silent) dispatch(openCartDrawer());
    },
    [dispatch]
  );

  return { add };
}

// ----------------------------------------------------------------------

export function useCart() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCart);
  const { data: products, isLoading: productsLoading, isError } = useGetProductsQuery();
  const { data: settings } = useGetSettingsQuery();

  const productMap = useMemo(() => new Map((products ?? []).map((p) => [String(p.id), p])), [products]);

  const lines = useMemo(
    () =>
      cart.items
        .map((item) => {
          const product = productMap.get(String(item.productId));
          if (!product) return null;
          return { ...item, product, price: getEffectivePrice(product), subtotal: getEffectivePrice(product) * item.quantity };
        })
        .filter(Boolean),
    [cart.items, productMap]
  );

  // Drop items whose product was deleted or unpublished
  useEffect(() => {
    if (!products) return;
    const stale = cart.items.filter((item) => !productMap.has(String(item.productId))).map((item) => item.key);
    if (stale.length) dispatch(pruneCart(stale));
  }, [products, productMap, cart.items, dispatch]);

  const totals = useMemo(
    () =>
      calculateTotals({
        lines,
        coupon: cart.coupon,
        shipping: settings?.shipping,
        shippingMethod: cart.shippingMethod,
        tax: settings?.tax,
      }),
    [lines, cart.coupon, cart.shippingMethod, settings]
  );

  const couponWarning = cart.coupon ? getCouponError(cart.coupon, totals.subtotal) : null;

  const { add } = useCartActions();

  const setQuantity = useCallback((key, quantity) => dispatch(updateQuantity({ key, quantity })), [dispatch]);
  const remove = useCallback((key) => dispatch(removeFromCart(key)), [dispatch]);
  const setCoupon = useCallback((coupon) => dispatch(applyCoupon(coupon)), [dispatch]);
  const clearCoupon = useCallback(() => dispatch(removeCoupon()), [dispatch]);
  const setShipping = useCallback((method) => dispatch(setShippingMethod(method)), [dispatch]);
  const clear = useCallback(() => dispatch(clearCart()), [dispatch]);

  return {
    lines,
    totals,
    settings,
    coupon: cart.coupon,
    couponWarning,
    shippingMethod: cart.shippingMethod,
    isEmpty: !lines.length,
    isLoading: productsLoading && !!cart.items.length,
    isError,
    add,
    setQuantity,
    remove,
    setCoupon,
    clearCoupon,
    setShipping,
    clear,
  };
}
