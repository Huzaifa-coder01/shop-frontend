import { createSlice } from '@reduxjs/toolkit';

// ----------------------------------------------------------------------

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { ids: [] },
  reducers: {
    toggleWishlist: (state, { payload: productId }) => {
      const id = String(productId);
      state.ids = state.ids.includes(id) ? state.ids.filter((item) => item !== id) : [id, ...state.ids];
    },
    removeFromWishlist: (state, { payload: productId }) => {
      state.ids = state.ids.filter((item) => item !== String(productId));
    },
    clearWishlist: (state) => {
      state.ids = [];
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;

export const selectWishlistIds = (state) => state.wishlist.ids;
export const selectIsWishlisted = (productId) => (state) => state.wishlist.ids.includes(String(productId));

export default wishlistSlice.reducer;
