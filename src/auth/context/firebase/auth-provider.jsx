import { useMemo, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';

import { AUTH } from './firebase';
import { AuthContext } from '../auth-context';

// ----------------------------------------------------------------------

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: true });

  useEffect(
    () =>
      onAuthStateChanged(AUTH, (user) => {
        if (user) {
          setState({ user, loading: false });
        } else {
          setState({ user: null, loading: false });
        }
      }),
    []
  );

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user
        ? {
            ...state.user,
            id: state.user.uid,
            role: 'admin',
          }
        : null,
      checkUserSession: async () => {},
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [state.user, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
