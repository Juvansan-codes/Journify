import { useEffect, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) => element.offsetParent !== null || element === document.activeElement,
  );
}

/**
 * Confines keyboard focus to `containerRef` while `active` is true, and
 * returns focus to the previously focused element on close.
 *
 * Without this, tabbing through the open mobile menu walks straight into the
 * page behind it — the links are still in the DOM and still focusable, so a
 * keyboard or screen-reader user ends up interacting with content they cannot
 * see. This is WCAG 2.4.3 (Focus Order) and 2.1.2 (No Keyboard Trap).
 *
 * @param containerRef   Element that should hold focus.
 * @param active         Whether the trap is engaged.
 * @param onEscape       Invoked when Escape is pressed, so the caller can close.
 * @param returnFocusRef Explicit element to focus on close. Preferred over the
 *                       previously-focused element, which is unreliable: a
 *                       mouse click does not focus a button on every platform,
 *                       so the trigger can be missed and focus falls back to
 *                       <body> — dumping the user at the top of the document.
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  active: boolean,
  onEscape?: () => void,
  returnFocusRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    // Captured on open rather than read during cleanup: by teardown the ref may
    // already have been detached, which would drop focus to <body>.
    const returnFocusTarget = returnFocusRef?.current ?? null;

    // Move focus into the dialog so the next Tab lands on its first control.
    const initial = getFocusable(container)[0] ?? container;
    initial.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscape?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || current === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      const restoreTarget = returnFocusTarget ?? previouslyFocused;
      restoreTarget?.focus({ preventScroll: true });
    };
  }, [containerRef, active, onEscape, returnFocusRef]);
}
