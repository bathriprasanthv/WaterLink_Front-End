import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

export function Select({
  label,
  options = [],
  error,
  hint,
  required,
  placeholder = 'Select an option',
  className = '',
  id,
  ...props
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          className={`w-full h-11 appearance-none rounded-card border bg-surface-card pl-3.5 pr-9 text-sm text-ink transition-colors duration-fast
            ${
              error
                ? 'border-red-500'
                : 'border-surface-border hover:border-navy-300 dark:hover:border-navy-600 focus:border-aqua-500'
            }`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const value = typeof opt === 'string' ? opt : opt.value;
            const labelText = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {labelText}
              </option>
            );
          })}
        </select>
        <ChevronDown className="w-4 h-4 text-ink-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
      {!error && hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
