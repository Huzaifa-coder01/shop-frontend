import { getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider, TwitterAuthProvider } from 'firebase/auth';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const firebaseApp = CONFIG.firebase.apiKey
  ? getApps().length
    ? getApps()[0]
    : initializeApp(CONFIG.firebase)
  : null;

// `CONFIG.auth.method` may not be 'firebase', in which case the Firebase env vars are
// never set. Skip `getAuth()` in that case since it throws synchronously on an invalid key.
export const AUTH = firebaseApp ? getAuth(firebaseApp) : null;

export const GOOGLE_PROVIDER = new GoogleAuthProvider();
export const GITHUB_PROVIDER = new GithubAuthProvider();
export const TWITTER_PROVIDER = new TwitterAuthProvider();
