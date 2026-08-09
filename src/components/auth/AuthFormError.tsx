/**
 * Form-level error banner.
 *
 * The wrapper is always rendered so the live region exists in the DOM before
 * the error arrives — assistive tech only announces changes inside a region it
 * is already observing, so a container that appears at the same moment as its
 * message is frequently missed entirely.
 */
export function AuthFormError({ message }: { message?: string }) {
  return (
    <div role="alert" aria-live="assertive">
      {message && (
        <div className="mb-4 bg-accent-pink border-4 border-black p-3 text-black font-black uppercase text-sm">
          {message}
        </div>
      )}
    </div>
  );
}
