import { supabase } from './supabase';

// LOGIN
export async function requestSignIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) {
    throw error;
  }

  return {
    isSuccessful: Boolean(data.session),
    user: data.user,
  };
}

// REGISTER
export async function requestSignUp({
  fullName,
  username,
  email,
  password,
}) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,

    options: {
      data: {
        full_name: fullName.trim(),
        username: username.trim().toLowerCase(),
      },
    },
  });

  if (error) {
    throw error;
  }

  return {
    isSuccessful: true,
    needsEmailConfirmation: !data.session,
    user: data.user,
  };
}

// LOGOUT
export async function requestSignOut() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}