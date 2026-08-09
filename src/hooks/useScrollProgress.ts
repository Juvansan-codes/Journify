import { useEffect, useSyncExternalStore } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';
import {
  getScrolledServerSnapshot,
  getScrolledSnapshot,
  subscribeToProgress,
  subscribeToScrolled,
} from '../lib/scroll-store';

interface ScrollProgress {
  /** True once the page has scrolled past the navbar threshold. */
  isScrolled: boolean;
  /**
   * Document scroll completion in the 0–1 range, as a `MotionValue`.
   *
   * Returning a MotionValue rather than a number is deliberate: Framer reads
   * it outside the React render cycle, so the progress bar animates at 60fps
   * without scheduling a single re-render.
   */
  progress: MotionValue<number>;
}

export function useScrollProgress(): ScrollProgress {
  const isScrolled = useSyncExternalStore(
    subscribeToScrolled,
    getScrolledSnapshot,
    getScrolledServerSnapshot,
  );

  const progress = useMotionValue(0);

  useEffect(() => subscribeToProgress((value) => progress.set(value)), [progress]);

  return { isScrolled, progress };
}
