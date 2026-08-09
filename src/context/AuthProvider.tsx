import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getAuthAdapter, type AuthUser } from '../lib/auth';
import { AuthContext, type AuthContextValue } from './auth-context';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore any existing session before the first guarded render, so a signed-in
  // user reloading a protected page is not bounced to the login screen.
  useEffect(() => {
    let cancelled = false;

    void getAuthAdapter()
      .then((adapter) => adapter.getCurrentUser())
      .then((restored) => {
        if (!cancelled) setUser(restored);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (credentials: { email: string; password: string }) => {
    const adapter = await getAuthAdapter();
    const signedIn = await adapter.signIn(credentials);
    setUser(signedIn);
    return signedIn;
  }, []);

  const signUp = useCallback(
    async (details: { name: string; email: string; password: string }) => {
      const adapter = await getAuthAdapter();
      return adapter.signUp(details);
    },
    [],
  );

  const verifyCode = useCallback(async (input: { email: string; code: string }) => {
    const adapter = await getAuthAdapter();
    const verified = await adapter.verifyCode(input);
    setUser(verified);
    return verified;
  }, []);

  const resendCode = useCallback(async (input: { email: string }) => {
    const adapter = await getAuthAdapter();
    return adapter.resendCode(input);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const adapter = await getAuthAdapter();
    const signedIn = await adapter.signInWithGoogle();
    setUser(signedIn);
    return signedIn;
  }, []);

  const signOut = useCallback(async () => {
    const adapter = await getAuthAdapter();
    await adapter.signOut();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      signIn,
      signUp,
      verifyCode,
      resendCode,
      signInWithGoogle,
      signOut,
    }),
    [user, isLoading, signIn, signUp, verifyCode, resendCode, signInWithGoogle, signOut],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
