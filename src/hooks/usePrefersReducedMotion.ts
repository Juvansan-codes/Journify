import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onStoreChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};

  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onStoreChange);
  return () => query.removeEventListener('change', onStoreChange);
}

function getSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Reads the OS-level "reduce motion" accessibility setting and stays in sync
 * if the user changes it while the tab is open.
 *
 * Users with vestibular disorders can be made physically ill by parallax,
 * scroll-hijacking and large transform animations. This site runs Lenis
 * smooth scroll plus a large amount of Framer Motion, so honouring the
 * setting is a WCAG 2.3.3 (Animation from Interactions) requirement, not a
 * nicety.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
