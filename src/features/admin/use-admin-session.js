import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { CONFIG } from 'src/config-global';
import { authService } from 'src/services/auth-service';
import { logout, setUser, selectUser } from 'src/store/slices/userSlice';

// ----------------------------------------------------------------------
// Admin session on top of the project's existing (persisted) Redux user slice.
// ----------------------------------------------------------------------

export function useAdminSession() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  // redux-persist restores the slice asynchronously; wait before deciding
  const ready = useSelector((state) => state.user?._persist?.rehydrated ?? true);

  const isAdmin = Boolean(user && CONFIG.shop.adminPermissions.includes(user.permission));

  const signIn = useCallback(
    async (credentials) => {
      const admin = await authService.adminLogin(credentials);
      dispatch(setUser(admin));
      return admin;
    },
    [dispatch]
  );

  const signOut = useCallback(() => dispatch(logout()), [dispatch]);

  return { user: isAdmin ? user : null, isAdmin, ready, signIn, signOut };
}
