import { configureStore, createAction } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { authApi } from './Reducer/auth';
import userReducer from './slices/userSlice';
import { walletsApi } from './Reducer/wallets-api';
import { categoriesApi } from './Reducer/categories-api';
import { sampleApi } from './Reducer/sample-api';
import { shopApi } from './Reducer/shop-api';
import cartReducer from './slices/cart-slice';
import wishlistReducer from './slices/wishlist-slice';
import browsingReducer from './slices/browsing-slice';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user'],
};

export const resetApiState = createAction('api/resetApiState');

const persistedUserReducer = persistReducer(persistConfig, userReducer);

const persistedCartReducer = persistReducer({ key: 'nich-cart', storage, blacklist: ['drawerOpen'] }, cartReducer);
const persistedWishlistReducer = persistReducer({ key: 'nich-wishlist', storage }, wishlistReducer);
const persistedBrowsingReducer = persistReducer({ key: 'nich-browsing', storage }, browsingReducer);

export const store = configureStore({
  reducer: {
    [shopApi.reducerPath]: shopApi.reducer,
    cart: persistedCartReducer,
    wishlist: persistedWishlistReducer,
    browsing: persistedBrowsingReducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [walletsApi.reducerPath]: walletsApi.reducer,
    [sampleApi.reducerPath]: sampleApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    user: persistedUserReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      authApi.middleware,
      walletsApi.middleware,
      sampleApi.middleware,
      categoriesApi.middleware,
      shopApi.middleware
    ),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

