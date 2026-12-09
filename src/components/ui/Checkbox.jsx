import { useId } from 'react';

export function Checkbox({ label, description, error, className = '', id, ...props }) {
  const generatedId = useId();
  const boxId = id || generatedId;

  return (
    <div className={className}>
      <label htmlFor={boxId} className="inline-flex items-start gap-2.5 cursor-pointer select-none">
        <input
          id={boxId}
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-surface-border text-aqua-600 focus:ring-aqua-500 accent-aqua-600"
          {...props}
        />
        <span className="text-sm leading-snug">
          <span className="font-medium text-ink block">{label}</span>
          {description && <span className="text-xs text-ink-muted block mt-0.5">{description}</span>}
        </span>
      </label>
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
