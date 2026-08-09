import { createContext, use } from 'react';
import type { AuthUser } from '../lib/auth';

export interface AuthContextValue {
  user: AuthUser | null;
  /** True until the initial session restore completes. */
  isLoading: boolean;
  signIn: (credentials: { email: string; password: string }) => Promise<AuthUser>;
  signUp: (details: { name: string; email: string; password: string }) => Promise<{ email: string }>;
  verifyCode: (input: { email: string; code: string }) => Promise<AuthUser>;
  resendCode: (input: { email: string }) => Promise<void>;
  signInWithGoogle: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Kept in its own module rather than alongside the provider: a file that
 * exports both a component and a hook breaks React Fast Refresh, which then
 * full-reloads the page on every edit instead of preserving state.
 */
export function useAuth(): AuthContextValue {
  const context = use(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
