import { forwardRef, useId } from 'react';

export const Input = forwardRef(function Input(
  { label, error, hint, required, className = '', leftAddon, rightAddon, id, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {leftAddon && (
          <span className="absolute left-3 text-ink-muted pointer-events-none flex items-center">
            {leftAddon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={`w-full h-11 rounded-card border bg-surface-card text-sm text-ink placeholder:text-ink-muted transition-colors duration-fast
            ${leftAddon ? 'pl-9' : 'px-3.5'}
            ${rightAddon ? 'pr-9' : 'pr-3.5'}
            ${
              error
                ? 'border-red-500 focus:border-red-500'
                : 'border-surface-border hover:border-navy-300 dark:hover:border-navy-600 focus:border-aqua-500'
            }`}
          {...props}
        />
        {rightAddon && (
          <span className="absolute right-3 text-ink-muted flex items-center">{rightAddon}</span>
        )}
      </div>
      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="mt-1 text-xs text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
});
