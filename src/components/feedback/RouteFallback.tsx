/**
 * Shown while a lazily-loaded route chunk is in flight.
 *
 * `role="status"` with a polite live region announces the wait to screen
 * readers; the visible skeleton keeps the brutalist frame on screen so the
 * transition does not read as a blank page.
 */
export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-white px-6 py-28"
    >
      <div className="w-full max-w-md bg-white border-4 border-black brutal-shadow p-8">
        <span className="sr-only">Loading page</span>
        <div aria-hidden="true" className="space-y-5">
          <div className="h-8 w-2/3 border-4 border-black bg-accent-yellow animate-pulse-soft" />
          <div className="h-4 w-full border-2 border-black bg-bg-alt animate-pulse-soft" />
          <div className="h-4 w-5/6 border-2 border-black bg-bg-alt animate-pulse-soft" />
          <div className="h-12 w-full border-4 border-black bg-bg-alt animate-pulse-soft" />
        </div>
      </div>
    </div>
  );
}
