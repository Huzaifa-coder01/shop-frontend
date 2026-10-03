import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import { handleApiError } from './handleApiError';
import { logout } from './slices/userSlice';

export const createCustomFetchBaseQuery = () => {
  const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const state = getState();
      const token = state?.user?.user?.token;

      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });

  return async (arg, api, extraOptions) => {
    const result = await baseQuery(arg, api, extraOptions);

    if (result.error) {
      const message = handleApiError(result.error);
      console.error('API Error:', message);

      const { status } = result.error;

      if (status === 401) {
        const isBrowser = typeof window !== 'undefined';
        const isOnLoginPage =
          isBrowser &&
          (window.location.pathname === '/auth/sign-in' ||
            window.location.pathname === '/auth/jwt/sign-in');

        if (!isOnLoginPage) {
          api.dispatch(logout());

          if (isBrowser) {
            window.location.replace('/auth/sign-in');
          }
        }
      }
    }

    return result;
  };
};

