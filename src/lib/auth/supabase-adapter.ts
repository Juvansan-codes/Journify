import { supabase } from '../supabase';
import { AuthError, type AuthAdapter, type AuthUser } from './types';

/**
 * Supabase implementation of the auth contract.
 *
 * NOT YET VERIFIED AGAINST A LIVE PROJECT — at the time of writing no Supabase
 * instance had been provisioned, so this has been written against the
 * documented API but never executed. Treat it as a starting point to test
 * rather than as working code: expect the OTP flow in particular to need
 * adjustment once the backend team confirms whether verification is done by
 * email OTP or by magic link.
 *
 * `lib/auth/index.ts` selects this adapter automatically once the Supabase
 * environment variables are present.
 */

function toUser(input: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
  email_confirmed_at?: string | null;
}): AuthUser {
  const name = typeof input.user_metadata?.name === 'string' ? input.user_metadata.name : '';

  return {
    id: input.id,
    email: input.email ?? '',
    name: name || (input.email ?? '').split('@')[0],
    verified: Boolean(input.email_confirmed_at),
  };
}

function translate(message: string): AuthError {
  const normalised = message.toLowerCase();

  if (normalised.includes('invalid login')) {
    return new AuthError('invalid_credentials', 'That email and password do not match.');
  }
  if (normalised.includes('already registered')) {
    return new AuthError('email_taken', 'An account with that email already exists.');
  }
  if (normalised.includes('expired')) {
    return new AuthError('expired_code', 'That code has expired. Request a new one.');
  }
  if (normalised.includes('invalid') && normalised.includes('token')) {
    return new AuthError('invalid_code', 'That code is not correct. Check it and try again.');
  }
  if (normalised.includes('rate limit')) {
    return new AuthError('rate_limited', 'Too many attempts. Please wait a moment.');
  }

  return new AuthError('unknown', message);
}

export const supabaseAuthAdapter: AuthAdapter = {
  async getCurrentUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return null;
    return toUser(data.user);
  },

  async signIn({ email, password }) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw translate(error.message);
    if (!data.user) throw new AuthError('unknown', 'Sign in did not return a user.');
    return toUser(data.user);
  },

  async signUp({ name, email, password }) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw translate(error.message);
    return { email };
  },

  async verifyCode({ email, code }) {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    });
    if (error) throw translate(error.message);
    if (!data.user) throw new AuthError('unknown', 'Verification did not return a user.');
    return toUser(data.user);
  },

  async resendCode({ email }) {
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    if (error) throw translate(error.message);
  },

  async signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    });
    if (error) throw translate(error.message);

    // signInWithOAuth redirects the browser, so this never resolves normally.
    // The session is picked up by getCurrentUser after the round trip.
    return new Promise<AuthUser>(() => {});
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw translate(error.message);
  },
};
