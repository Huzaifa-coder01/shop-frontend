import {
  signUp as _signUp,
  signIn as _signIn,
  signOut as _signOut,
  resetPassword as _resetPassword,
  confirmSignUp as _confirmSignUp,
  resendSignUpCode as _resendSignUpCode,
  confirmResetPassword as _confirmResetPassword,
} from 'aws-amplify/auth';

// ----------------------------------------------------------------------

export async function signInWithPassword({ username, password }) {
  try {
    await _signIn({ username, password });
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signUp({ username, password, firstName, lastName }) {
  try {
    const { userId } = await _signUp({
      username,
      password,
      options: {
        userAttributes: {
          email: username,
          given_name: firstName,
          family_name: lastName,
        },
      },
    });

    if (!userId) {
      throw new Error('Sign up failed!');
    }

    console.info('UserId: ', userId);
  } catch (error) {
    console.error('Error during sign up:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function confirmSignUp({ username, confirmationCode }) {
  try {
    await _confirmSignUp({ username, confirmationCode });
  } catch (error) {
    console.error('Error during confirm sign up:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function resendSignUpCode({ username }) {
  try {
    await _resendSignUpCode({ username });
  } catch (error) {
    console.error('Error resending sign up code:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function resetPassword({ username }) {
  try {
    await _resetPassword({ username });
  } catch (error) {
    console.error('Error during reset password:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function updatePassword({ username, confirmationCode, newPassword }) {
  try {
    await _confirmResetPassword({ username, confirmationCode, newPassword });
  } catch (error) {
    console.error('Error during update password:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signOut() {
  try {
    await _signOut();
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
}
