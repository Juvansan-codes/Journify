import type { InputHTMLAttributes, Ref } from 'react';

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * A labelled text input with its error wired up correctly.
 *
 * Centralising this is what keeps the accessibility consistent: every field
 * gets a real `<label for>`, `aria-invalid` when it fails validation, and an
 * `aria-describedby` pointing at both the hint and the error, so a screen
 * reader announces why the field was rejected instead of just that it was.
 */
export function FormField({ id, label, error, hint, ref, className = '', ...props }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-black uppercase text-black mb-2 tracking-widest">
        {label}
      </label>

      {hint && (
        <p id={hintId} className="text-xs font-bold text-black/70 mb-2">
          {hint}
        </p>
      )}

      <input
        id={id}
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full bg-white border-4 p-3 text-black font-bold transition-colors ${
          error ? 'border-accent-pink bg-accent-pink/10' : 'border-black focus:bg-accent-yellow/10'
        } ${className}`}
        {...props}
      />

      {error && (
        <p id={errorId} className="mt-2 text-sm font-black uppercase text-black bg-accent-pink border-2 border-black px-3 py-1 inline-block">
          {error}
        </p>
      )}
    </div>
  );
}
