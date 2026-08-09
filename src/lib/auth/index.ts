import type { AuthAdapter } from './types';
import { mockAuthAdapter } from './mock-adapter';

export * from './types';
export { MOCK_CREDENTIALS } from './mock-adapter';

/**
 * Selects the auth backend: Supabase when it is actually configured, the
 * in-memory adapter otherwise.
 *
 * The check is deliberately explicit rather than trusting `lib/supabase.ts`,
 * which falls back to placeholder strings ('your-anon-key') when the
 * environment is empty. That fallback builds a client that looks valid and
 * fails at request time with an opaque error; checking here means an
 * unconfigured environment degrades to the mock instead of to a broken
 * network call.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  url && anonKey && !url.includes('your-project-ref') && !anonKey.includes('your-anon-key'),
);

let adapterPromise: Promise<AuthAdapter> | null = null;

/**
 * Resolves the active adapter, loading the Supabase implementation on demand.
 *
 * The dynamic import matters: `@supabase/supabase-js` is 207 kB, and importing
 * it statically put the entire SDK on the critical path of every page load --
 * including for the majority of visitors who never open a form. Deferring it
 * means an unconfigured build ships none of it at all, and a configured build
 * fetches it in parallel with the first session restore rather than ahead of
 * first paint.
 */
export function getAuthAdapter(): Promise<AuthAdapter> {
  adapterPromise ??= isSupabaseConfigured
    ? import('./supabase-adapter').then((module) => module.supabaseAuthAdapter)
    : Promise.resolve(mockAuthAdapter);

  return adapterPromise;
}
