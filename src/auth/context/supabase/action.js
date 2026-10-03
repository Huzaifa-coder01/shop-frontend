import { supabase } from './supabase';

// ----------------------------------------------------------------------

export async function signInWithPassword({ email, password }) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error during sign in with password:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signUp({ email, password, firstName, lastName }) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: `${firstName} ${lastName}` },
      },
    });

    if (error) {
      throw error;
    }

    if (!data?.user?.identities?.length) {
      throw new Error('This user already exists');
    }

    return data;
  } catch (error) {
    console.error('Error during sign up:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function resetPassword({ email }) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error during reset password:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export async function updatePassword({ password }) {
  try {
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error during update password:', error);
    throw error;
  }
}
