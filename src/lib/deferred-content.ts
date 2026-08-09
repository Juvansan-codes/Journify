/**
 * Escape hatch for content that is normally mounted lazily on scroll.
 *
 * `DeferUntilVisible` keeps below-the-fold sections out of the DOM until the
 * user approaches them. That breaks anchor navigation: `#services` cannot be
 * scrolled to if the Services section has not mounted yet. Any code that needs
 * the full document — anchor jumps, in-page search, printing — calls
 * `revealAllDeferredContent()` first, which mounts every deferred block at
 * once and is a no-op on subsequent calls.
 */

type Listener = () => void;

let revealed = false;
const listeners = new Set<Listener>();

export function revealAllDeferredContent() {
  if (revealed) return;
  revealed = true;
  for (const listener of listeners) listener();
}

export function isDeferredContentRevealed() {
  return revealed;
}

export function subscribeToReveal(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
