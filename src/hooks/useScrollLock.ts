import { useEffect } from 'react';
import { pauseSmoothScroll, resumeSmoothScroll } from '../lib/smooth-scroll';

/**
 * Freezes background scrolling while an overlay is open.
 *
 * Compensates for the removed scrollbar with matching padding so the layout
 * does not jump sideways when the menu opens, and pauses Lenis, which would
 * otherwise keep scrolling the page behind the overlay.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    pauseSmoothScroll();
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      resumeSmoothScroll();
    };
  }, [locked]);
}
