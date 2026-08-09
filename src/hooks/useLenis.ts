import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { registerSmoothScroll } from '../lib/smooth-scroll';

/**
 * Installs Lenis smooth scrolling as a progressive enhancement.
 *
 * Two deliberate choices here:
 *
 *  - Visitors who ask for reduced motion never load Lenis at all. Scroll
 *    hijacking is the most common trigger for motion sickness on the web, so
 *    for them the browser's native scrolling is left completely alone.
 *  - The library is imported dynamically. Native scrolling already works
 *    before it arrives, so there is no reason for 18 kB of scroll easing to
 *    block first paint.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      registerSmoothScroll(null);
      return;
    }

    let cancelled = false;
    let frameId: number | null = null;
    let instance: Lenis | null = null;

    void import('lenis').then(({ default: LenisConstructor }) => {
      if (cancelled) return;

      instance = new LenisConstructor({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
        infinite: false,
      });

      lenisRef.current = instance;
      registerSmoothScroll(instance);

      // The previous implementation never cancelled this loop, so every
      // remount left another rAF chain running against a destroyed instance.
      frameId = requestAnimationFrame(function raf(time: number) {
        instance?.raf(time);
        frameId = requestAnimationFrame(raf);
      });
    });

    return () => {
      cancelled = true;
      if (frameId !== null) cancelAnimationFrame(frameId);
      instance?.destroy();
      lenisRef.current = null;
      registerSmoothScroll(null);
    };
  }, [prefersReducedMotion]);

  return lenisRef;
}
