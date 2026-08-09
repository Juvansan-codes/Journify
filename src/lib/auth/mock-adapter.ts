import { AuthError, type AuthAdapter, type AuthUser, type PendingVerification } from './types';

/**
 * In-memory auth backend used until the real one is available.
 *
 * It is not a stub that always succeeds. It enforces the same rules the real
 * backend will — rejecting duplicate registrations, wrong passwords and bad
 * codes — so the error paths in the UI are exercised during development rather
 * than discovered after integration. Sessions persist to sessionStorage so a
 * reload behaves like a real one.
 *
 * The demo account below is seeded so the signed-in state is reachable without
 * registering first. It exists only in this file and disappears with it.
 */

const SESSION_KEY = 'journify.auth.session';
const VERIFICATION_CODE = '123456';

interface StoredAccount extends AuthUser {
  password: string;
}

const accounts = new Map<string, StoredAccount>([
  [
    'student@journify.test',
    {
      id: 'demo-user',
      email: 'student@journify.test',
      name: 'Demo Student',
      verified: true,
      password: 'Password1',
    },
  ],
]);

const pendingCodes = new Map<string, string>();

function latency(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toUser(account: StoredAccount): AuthUser {
  const { password: _password, ...user } = account;
  return user;
}

function persist(user: AuthUser | null) {
  try {
    if (user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Private browsing modes can refuse storage; a lost session is recoverable.
  }
}

export const mockAuthAdapter: AuthAdapter = {
  async getCurrentUser() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  },

  async signIn({ email, password }) {
    await latency();

    const account = accounts.get(email.toLowerCase());
    if (!account || account.password !== password) {
      throw new AuthError('invalid_credentials', 'That email and password do not match.');
    }

    const user = toUser(account);
    persist(user);
    return user;
  },

  async signUp({ name, email, password }) {
    await latency();

    const key = email.toLowerCase();
    if (accounts.has(key)) {
      throw new AuthError('email_taken', 'An account with that email already exists.');
    }

    accounts.set(key, {
      id: `user-${accounts.size + 1}`,
      email: key,
      name,
      verified: false,
      password,
    });
    pendingCodes.set(key, VERIFICATION_CODE);

    return { email: key } satisfies PendingVerification;
  },

  async verifyCode({ email, code }) {
    await latency(800);

    const key = email.toLowerCase();
    const account = accounts.get(key);
    if (!account) {
      throw new AuthError('unknown', 'We could not find that registration. Please sign up again.');
    }

    if (pendingCodes.get(key) !== code) {
      throw new AuthError('invalid_code', 'That code is not correct. Check it and try again.');
    }

    account.verified = true;
    pendingCodes.delete(key);

    const user = toUser(account);
    persist(user);
    return user;
  },

  async resendCode({ email }) {
    await latency();
    pendingCodes.set(email.toLowerCase(), VERIFICATION_CODE);
  },

  async signInWithGoogle() {
    await latency(900);

    const user: AuthUser = {
      id: 'google-user',
      email: 'student@gmail.com',
      name: 'Google Student',
      verified: true,
    };
    persist(user);
    return user;
  },

  async signOut() {
    await latency(200);
    persist(null);
  },
};

/** Surfaced in the UI so testers know how to reach the signed-in state. */
export const MOCK_CREDENTIALS = {
  email: 'student@journify.test',
  password: 'Password1',
  code: VERIFICATION_CODE,
};
