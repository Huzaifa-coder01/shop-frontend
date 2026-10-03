import {
  signOut as _signOut,
  signInWithPopup,
  updateProfile,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail as _sendPasswordResetEmail,
} from 'firebase/auth';

import { AUTH, GOOGLE_PROVIDER, GITHUB_PROVIDER, TWITTER_PROVIDER } from './firebase';

// ----------------------------------------------------------------------

export async function signInWithPassword({ email, password }) {
  try {
    await signInWithEmailAndPassword(AUTH, email, password);
  } catch (error) {
    console.error('Error during sign in with password:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signInWithGoogle() {
  try {
    await signInWithPopup(AUTH, GOOGLE_PROVIDER);
  } catch (error) {
    console.error('Error during sign in with Google:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signInWithGithub() {
  try {
    await signInWithPopup(AUTH, GITHUB_PROVIDER);
  } catch (error) {
    console.error('Error during sign in with Github:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signInWithTwitter() {
  try {
    await signInWithPopup(AUTH, TWITTER_PROVIDER);
  } catch (error) {
    console.error('Error during sign in with Twitter:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signUp({ email, password, firstName, lastName }) {
  try {
    const userCredential = await createUserWithEmailAndPassword(AUTH, email, password);

    const { user } = userCredential;

    await updateProfile(user, { displayName: `${firstName} ${lastName}` });
  } catch (error) {
    console.error('Error during sign up:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signOut() {
  try {
    await _signOut(AUTH);
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function sendPasswordResetEmail({ email }) {
  try {
    await _sendPasswordResetEmail(AUTH, email);
  } catch (error) {
    console.error('Error during send password reset email:', error);
    throw error;
  }
}
