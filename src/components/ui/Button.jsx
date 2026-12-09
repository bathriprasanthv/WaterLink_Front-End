import { Spinner } from './Spinner';

const VARIANTS = {
  primary:
    'bg-navy-900 text-white hover:bg-navy-800 dark:bg-aqua-500 dark:text-navy-950 dark:hover:bg-aqua-400 shadow-soft',
  accent:
    'bg-aqua-500 text-white hover:bg-aqua-600 shadow-soft',
  aqua:
    'bg-aqua-500 text-white hover:bg-aqua-600 shadow-soft',
  secondary:
    'bg-surface-muted text-ink hover:bg-navy-100 dark:hover:bg-navy-800 border border-surface-border',
  outline:
    'bg-transparent border border-surface-border text-ink hover:bg-surface-muted',
  ghost:
    'bg-transparent text-ink-secondary hover:text-ink hover:bg-surface-muted',
  danger:
    'bg-red-600 text-white hover:bg-red-700 shadow-soft',
  amber:
    'bg-amber-500 text-navy-950 hover:bg-amber-600 font-semibold shadow-soft',
};

const SIZES = {
  xs: 'h-8 px-2.5 text-xs rounded-lg gap-1.5',
  sm: 'h-9 px-3.5 text-sm rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-card gap-2',
  lg: 'h-12 px-6 text-base rounded-card gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  className = '',
  leftIcon,
  rightIcon,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-medium transition-all duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950 disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap ${
        fullWidth ? 'w-full' : ''
      } ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
}
