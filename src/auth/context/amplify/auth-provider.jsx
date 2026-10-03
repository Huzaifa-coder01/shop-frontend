import { useMemo, useEffect, useState, useCallback } from 'react';
import { Hub } from 'aws-amplify/utils';
import { getCurrentUser, fetchUserAttributes } from 'aws-amplify/auth';

import { AuthContext } from '../auth-context';
import { AmplifyConfig } from './amplify-config';

// ----------------------------------------------------------------------

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: true });

  const checkUserSession = useCallback(async () => {
    try {
      const currentUser = await getCurrentUser();
      const userAttributes = await fetchUserAttributes();

      setState({
        user: {
          ...currentUser,
          ...userAttributes,
          id: currentUser.userId,
          displayName: `${userAttributes.given_name ?? ''} ${userAttributes.family_name ?? ''}`.trim(),
          role: 'admin',
        },
        loading: false,
      });
    } catch (error) {
      console.error(error);
      setState({ user: null, loading: false });
    }
  }, []);

  useEffect(() => {
    checkUserSession();

    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      if (['signedIn', 'signedOut', 'tokenRefresh'].includes(payload.event)) {
        checkUserSession();
      }
    });

    return unsubscribe;
  }, [checkUserSession]);

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      checkUserSession,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, state.user, status]
  );

  return (
    <>
      <AmplifyConfig />
      <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>
    </>
  );
}
