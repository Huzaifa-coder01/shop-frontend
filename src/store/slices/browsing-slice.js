import { createSlice } from '@reduxjs/toolkit';

// ----------------------------------------------------------------------
// Shopper conveniences remembered on this device: recently viewed products
// and the last checkout details (so returning customers don't retype them).
// ----------------------------------------------------------------------

const MAX_RECENT = 12;

const browsingSlice = createSlice({
  name: 'browsing',
  initialState: { recentlyViewed: [], savedCustomer: null },
  reducers: {
    trackProductView: (state, { payload: productId }) => {
      const id = String(productId);
      state.recentlyViewed = [id, ...state.recentlyViewed.filter((item) => item !== id)].slice(0, MAX_RECENT);
    },
    saveCustomerDetails: (state, { payload }) => {
      state.savedCustomer = payload;
    },
    forgetCustomerDetails: (state) => {
      state.savedCustomer = null;
    },
  },
});

export const { trackProductView, saveCustomerDetails, forgetCustomerDetails } = browsingSlice.actions;

export const selectRecentlyViewed = (state) => state.browsing.recentlyViewed;
export const selectSavedCustomer = (state) => state.browsing.savedCustomer;

export default browsingSlice.reducer;
