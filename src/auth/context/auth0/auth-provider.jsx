import { useMemo, useEffect, useCallback } from 'react';
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react';

import { CONFIG } from 'src/config-global';

import { AuthContext } from '../auth-context';

// ----------------------------------------------------------------------

export function AuthProvider({ children }) {
  return (
    <Auth0Provider
      domain={CONFIG.auth0.domain}
      clientId={CONFIG.auth0.clientId}
      authorizationParams={{ redirect_uri: CONFIG.auth0.callbackUrl }}
      onRedirectCallback={(appState) => {
        window.location.replace(appState?.returnTo || CONFIG.auth.redirectPath);
      }}
    >
      <AuthContextSync>{children}</AuthContextSync>
    </Auth0Provider>
  );
}

// ----------------------------------------------------------------------

function AuthContextSync({ children }) {
  const {
    user,
    error,
    isLoading,
    isAuthenticated,
    getAccessTokenSilently,
    getIdTokenClaims,
  } = useAuth0();

  const checkUserSession = useCallback(async () => {
    try {
      await getAccessTokenSilently();
    } catch (err) {
      console.error(err);
    }
  }, [getAccessTokenSilently]);

  useEffect(() => {
    if (error) {
      console.error(error);
    }
  }, [error]);

  const status = isLoading ? 'loading' : isAuthenticated ? 'authenticated' : 'unauthenticated';

  const memoizedValue = useMemo(
    () => ({
      user: user
        ? {
            ...user,
            id: user.sub,
            displayName: user.name,
            photoURL: user.picture,
            role: 'admin',
          }
        : null,
      checkUserSession,
      getIdTokenClaims,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, getIdTokenClaims, status, user]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
