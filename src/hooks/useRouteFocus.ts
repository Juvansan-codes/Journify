import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../lib/smooth-scroll';

/**
 * Restores scroll position and moves focus on navigation.
 *
 * A client-side route change does not reset scroll or focus the way a real
 * page load does, so without this you land halfway down the next page with the
 * keyboard caret still parked on the link you just activated. Screen readers
 * also get no signal that the view changed.
 *
 * Hash targets are honoured first, so `/#services` works from any route —
 * previously the navbar's `#services` links did nothing at all on /login,
 * because that section only exists on the home page.
 */
export function useRouteFocus(mainRef: React.RefObject<HTMLElement | null>) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target route has committed before measuring.
      const frame = requestAnimationFrame(() => scrollToSection(hash));
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash, mainRef]);
}
