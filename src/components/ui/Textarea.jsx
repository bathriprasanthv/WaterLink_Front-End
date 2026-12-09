import { useId } from 'react';

export function Textarea({ label, error, hint, required, rows = 3, className = '', id, ...props }) {
  const generatedId = useId();
  const areaId = id || generatedId;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={areaId} className="block text-sm font-medium text-ink mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        id={areaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-card border bg-surface-card px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-fast
          ${
            error
              ? 'border-red-500'
              : 'border-surface-border hover:border-navy-300 dark:hover:border-navy-600 focus:border-aqua-500'
          }`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
      {!error && hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
