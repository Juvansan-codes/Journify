/**
 * "Skip to content" link — the first focusable element on the page.
 *
 * Keyboard and screen-reader users would otherwise have to tab through the
 * entire navbar on every page load before reaching the content. Visually
 * hidden until focused, then rendered in the site's brutalist style.
 * WCAG 2.4.1 (Bypass Blocks).
 */
export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  );
}
