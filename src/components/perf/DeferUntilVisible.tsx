import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { isDeferredContentRevealed, subscribeToReveal } from '../../lib/deferred-content';

interface DeferUntilVisibleProps {
  children: ReactNode;
  /**
   * Height reserved for the placeholder, in px. Must roughly match the real
   * section so that mounting it does not shift the page (Cumulative Layout
   * Shift stays at zero).
   */
  minHeight: number;
  /** How far ahead of the viewport to start loading. */
  rootMargin?: string;
}

/**
 * Mounts its children only once they are about to scroll into view.
 *
 * Pairing this with `React.lazy` is what actually moves the needle: a lazy
 * component that is rendered immediately downloads its chunk immediately, so
 * splitting alone buys nothing. Gating the mount behind an IntersectionObserver
 * keeps below-the-fold sections — and the animation libraries they pull in —
 * out of the critical path entirely, then streams them in ahead of the
 * scroll position so the user never sees a placeholder.
 */
export function DeferUntilVisible({
  children,
  minHeight,
  rootMargin = '600px 0px',
}: DeferUntilVisibleProps) {
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(
    () => isDeferredContentRevealed() || typeof IntersectionObserver === 'undefined',
  );

  // Anchor navigation needs the whole document present, so it can ask every
  // deferred block to mount immediately.
  useEffect(() => subscribeToReveal(() => setShouldRender(true)), []);

  useEffect(() => {
    if (shouldRender) return;

    const node = placeholderRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  if (shouldRender) {
    return <Suspense fallback={<SectionPlaceholder minHeight={minHeight} />}>{children}</Suspense>;
  }

  return <SectionPlaceholder ref={placeholderRef} minHeight={minHeight} />;
}

interface SectionPlaceholderProps {
  minHeight: number;
  ref?: React.Ref<HTMLDivElement>;
}

function SectionPlaceholder({ minHeight, ref }: SectionPlaceholderProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="w-full border-b-[6px] border-black bg-white"
      style={{ minHeight }}
    />
  );
}
