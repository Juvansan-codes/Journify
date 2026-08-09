export interface AuthUser {
  id: string;
  email: string;
  name: string;
  /** True once the account has cleared the 2FA / email verification step. */
  verified: boolean;
}

export interface PendingVerification {
  email: string;
}

export type AuthErrorCode =
  | 'invalid_credentials'
  | 'email_taken'
  | 'invalid_code'
  | 'expired_code'
  | 'rate_limited'
  | 'network'
  | 'unknown';

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

/**
 * The contract every auth backend must satisfy.
 *
 * The UI depends on this interface and never on a concrete provider, so the
 * mock implementation used during development and the real backend are
 * interchangeable. Swapping them is a one-line change in `lib/auth/index.ts`;
 * no page, form or component needs to know which one is active.
 */
export interface AuthAdapter {
  /** Current user, or null. Called once on boot to restore a session. */
  getCurrentUser(): Promise<AuthUser | null>;

  signIn(credentials: { email: string; password: string }): Promise<AuthUser>;

  /**
   * Creates the account. Returns the address awaiting verification rather than
   * a user, because the session does not exist until the code is confirmed.
   */
  signUp(details: { name: string; email: string; password: string }): Promise<PendingVerification>;

  verifyCode(input: { email: string; code: string }): Promise<AuthUser>;

  resendCode(input: { email: string }): Promise<void>;

  signInWithGoogle(): Promise<AuthUser>;

  signOut(): Promise<void>;
}
