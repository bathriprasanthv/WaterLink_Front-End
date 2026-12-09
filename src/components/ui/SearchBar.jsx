import { Search, X } from 'lucide-react';

export function SearchBar({
  value = '',
  onChange,
  onSubmit,
  placeholder = 'Search tankers, borewells, plumbers, RO, water testing...',
  className = '',
  size = 'md',
}) {
  const height = size === 'lg' ? 'h-12 text-base' : 'h-10 text-sm';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(value);
      }}
      className={`relative flex items-center w-full ${className}`}
    >
      <Search className="w-4 h-4 text-ink-muted absolute left-3.5 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`w-full ${height} pl-10 pr-9 rounded-card border border-surface-border bg-surface-card text-ink placeholder:text-ink-muted focus:border-aqua-500 transition-colors`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange?.('')}
          aria-label="Clear search"
          className="absolute right-3 p-0.5 text-ink-muted hover:text-ink"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </form>
  );
}
