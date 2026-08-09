import type Lenis from 'lenis';
import { revealAllDeferredContent } from './deferred-content';

/**
 * Registry for the single active Lenis instance.
 *
 * Lenis takes over wheel/touch scrolling at the window level, which means
 * `overflow: hidden` on <body> does *not* stop it — the page keeps scrolling
 * behind an open modal. Anything that needs to freeze or resume the page has
 * to talk to the instance itself, so it is registered here rather than being
 * trapped inside the hook that created it.
 */

let instance: Lenis | null = null;

/** How long to wait for a lazily-loaded section's chunk before giving up. */
const TARGET_TIMEOUT_MS = 4000;

export function registerSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
}

export function pauseSmoothScroll() {
  instance?.stop();
}

export function resumeSmoothScroll() {
  instance?.start();
}

/**
 * Jumps to a section by id.
 *
 * Sections below the fold are code-split and mounted on demand, so the target
 * frequently does not exist at click time: revealing it kicks off a chunk
 * download that resolves over the network. Scrolling therefore waits for the
 * element to actually appear in the DOM rather than assuming it is there on
 * the next frame.
 */
export function scrollToSection(hash: string, options: { immediate?: boolean } = {}) {
  const id = hash.startsWith('#') ? hash.slice(1) : hash;
  const immediate = options.immediate ?? false;

  revealAllDeferredContent();

  const existing = document.getElementById(id);
  if (existing) {
    scrollToTarget(existing, immediate);
    return true;
  }

  void waitForElement(id).then((element) => {
    if (element) scrollToTarget(element, immediate);
  });

  return true;
}

function scrollToTarget(target: HTMLElement, immediate: boolean) {
  if (instance) {
    instance.scrollTo(target, { offset: -96, immediate });
  } else {
    target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }

  // Keep the keyboard caret with the visual viewport, otherwise the next Tab
  // press resumes from the top of the document.
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Resolves once `id` exists in the document, or with null after a timeout.
 * A MutationObserver is used rather than polling so the scroll starts on the
 * same frame the section is committed.
 */
function waitForElement(id: string, timeoutMs = TARGET_TIMEOUT_MS): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    let settled = false;

    const finish = (element: HTMLElement | null) => {
      if (settled) return;
      settled = true;
      observer.disconnect();
      window.clearTimeout(timer);
      resolve(element);
    };

    const observer = new MutationObserver(() => {
      const element = document.getElementById(id);
      if (!element) return;
      // Let the sections above it finish swapping their placeholders for real
      // content before measuring, so the final position is accurate.
      // Raced against a timer because rAF is paused in background tabs, which
      // would otherwise strand the jump until the tab is focused again.
      requestAnimationFrame(() => requestAnimationFrame(() => finish(element)));
      window.setTimeout(() => finish(element), 100);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setTimeout(() => finish(document.getElementById(id)), timeoutMs);
  });
}
