import { CONFIG } from 'src/config-global';

import { MOCK_ADMINS } from 'src/data/mock-admins';

import { ApiError } from './api';

// ----------------------------------------------------------------------
// Admin authentication — POST /admin/auth/login
// Returns a user object compatible with the existing Redux `user` slice.
// ----------------------------------------------------------------------

export const SHOP_ADMIN_PERMISSION = 'shop-admin';

const wait = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const authService = {
  adminLogin: async ({ email, password }) => {
    await wait(CONFIG.shop.mockLatency * 2);

    const admin = MOCK_ADMINS.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
    if (!admin || admin.password !== password) {
      throw new ApiError('Incorrect email or password. Please try again.', 401);
    }

    return {
      basicInfo: { _id: admin.id, name: admin.name, email: admin.email },
      accountState: { userType: 'shopAdmin', status: 'active' },
      role: admin.role,
      permission: SHOP_ADMIN_PERMISSION,
      token: `mock-shop-admin-${admin.id}-${Date.now()}`,
      signedInAt: new Date().toISOString(),
    };
  },
};
