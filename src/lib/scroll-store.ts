/**
 * A single, rAF-coalesced scroll observer shared by every consumer.
 *
 * The previous `useScrollProgress` called `setState` on every scroll event,
 * which re-rendered the entire Navbar subtree on each frame while scrolling.
 *
 * Two changes fix that:
 *
 *  1. Scroll events are coalesced into at most one measurement per animation
 *     frame, so a burst of events costs one layout read instead of dozens.
 *  2. The continuous `progress` value is published out-of-band to subscribers
 *     (it drives a Framer `MotionValue`, never React state), so only the
 *     discrete `isScrolled` flag participates in rendering. React now
 *     re-renders on threshold crossings rather than on every frame.
 *
 * Listeners are registered lazily and the window listeners are torn down once
 * the last subscriber unmounts.
 */

type VoidListener = () => void;
type ProgressListener = (progress: number) => void;

/** Scroll offset (px) at which the navbar switches to its condensed state. */
const SCROLLED_THRESHOLD = 50;

let scrolled = false;
let progress = 0;
let frame: number | null = null;
let listening = false;

const flagListeners = new Set<VoidListener>();
const progressListeners = new Set<ProgressListener>();

function measure() {
  frame = null;

  const top = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const nextProgress = scrollable > 0 ? Math.min(1, Math.max(0, top / scrollable)) : 0;

  if (nextProgress !== progress) {
    progress = nextProgress;
    for (const listener of progressListeners) listener(progress);
  }

  const nextScrolled = top > SCROLLED_THRESHOLD;
  if (nextScrolled !== scrolled) {
    scrolled = nextScrolled;
    for (const listener of flagListeners) listener();
  }
}

function requestMeasure() {
  if (frame !== null) return;
  frame = requestAnimationFrame(measure);
}

function startListening() {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  window.addEventListener('scroll', requestMeasure, { passive: true });
  window.addEventListener('resize', requestMeasure, { passive: true });
  measure();
}

function stopListeningIfIdle() {
  if (!listening || flagListeners.size > 0 || progressListeners.size > 0) return;
  listening = false;
  window.removeEventListener('scroll', requestMeasure);
  window.removeEventListener('resize', requestMeasure);
  if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
}

export function subscribeToScrolled(listener: VoidListener) {
  flagListeners.add(listener);
  startListening();
  return () => {
    flagListeners.delete(listener);
    stopListeningIfIdle();
  };
}

export function getScrolledSnapshot() {
  return scrolled;
}

export function getScrolledServerSnapshot() {
  return false;
}

export function subscribeToProgress(listener: ProgressListener) {
  progressListeners.add(listener);
  startListening();
  listener(progress);
  return () => {
    progressListeners.delete(listener);
    stopListeningIfIdle();
  };
}
