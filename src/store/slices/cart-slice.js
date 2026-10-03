import { createSlice } from '@reduxjs/toolkit';

// ----------------------------------------------------------------------
// Cart keeps only references (productId, color, quantity). Prices and names are
// always read from the live catalogue so admin price changes apply immediately.
// ----------------------------------------------------------------------

const MAX_QUANTITY = 10;

const lineKey = (productId, color) => `${productId}::${color ?? ''}`;

const initialState = {
  items: [], // [{ key, productId, color, quantity, addedAt }]
  coupon: null, // validated coupon snapshot; re-validated by the order service at checkout
  shippingMethod: 'standard',
  drawerOpen: false, // UI only — excluded from persistence
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const { productId, color = null, quantity = 1, maxQuantity = MAX_QUANTITY } = payload;
      const key = lineKey(productId, color);
      const existing = state.items.find((item) => item.key === key);
      const limit = Math.min(MAX_QUANTITY, maxQuantity);
      if (existing) {
        existing.quantity = Math.min(limit, existing.quantity + quantity);
      } else {
        state.items.push({ key, productId, color, quantity: Math.min(limit, quantity), addedAt: Date.now() });
      }
    },
    updateQuantity: (state, { payload: { key, quantity } }) => {
      const item = state.items.find((i) => i.key === key);
      if (item) item.quantity = Math.max(1, Math.min(MAX_QUANTITY, quantity));
    },
    removeFromCart: (state, { payload: key }) => {
      state.items = state.items.filter((item) => item.key !== key);
    },
    pruneCart: (state, { payload: keys }) => {
      state.items = state.items.filter((item) => !keys.includes(item.key));
    },
    applyCoupon: (state, { payload: coupon }) => {
      state.coupon = coupon;
    },
    removeCoupon: (state) => {
      state.coupon = null;
    },
    setShippingMethod: (state, { payload }) => {
      state.shippingMethod = payload;
    },
    openCartDrawer: (state) => {
      state.drawerOpen = true;
    },
    closeCartDrawer: (state) => {
      state.drawerOpen = false;
    },
    clearCart: () => initialState,
  },
});

export const { addToCart, updateQuantity, removeFromCart, pruneCart, applyCoupon, removeCoupon, setShippingMethod, clearCart, openCartDrawer, closeCartDrawer } = cartSlice.actions;

export const CART_MAX_QUANTITY = MAX_QUANTITY;

export const selectCart = (state) => state.cart;
export const selectCartDrawerOpen = (state) => state.cart.drawerOpen;
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export default cartSlice.reducer;
