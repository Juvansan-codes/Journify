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

    /*
     * Only claim focus if the incoming page has not already placed it.
     *
     * Effects run child-first, so a page that focuses its own field on mount
     * (the OTP form, for example) has already done so by the time this runs —
     * blindly focusing <main> here would yank the caret straight back out.
     * Focus already sitting inside <main> means the route made a deliberate
     * choice, so it is left alone; anything else (typically the nav link that
     * was just clicked, which lives in the header) means nobody claimed it and
     * <main> is the right landing spot.
     */
    const main = mainRef.current;
    if (!main) return;

    const active = document.activeElement;
    if (!active || !main.contains(active)) {
      main.focus({ preventScroll: true });
    }
  }, [pathname, hash, mainRef]);
}
