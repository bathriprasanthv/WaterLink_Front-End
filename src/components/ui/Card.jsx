export function Card({
  children,
  className = '',
  padding = 'md',
  hover = false,
  as: Component = 'div',
  ...props
}) {
  const padClass = {
    none: '',
    sm: 'p-5',
    md: 'p-6',
    lg: 'p-6 sm:p-8',
  }[padding];

  return (
    <Component
      className={`bg-surface-card border border-surface-border rounded-2xl shadow-soft ${
        hover
          ? 'transition-all duration-normal hover:shadow-elevated hover:-translate-y-0.5 hover:border-aqua-300 dark:hover:border-aqua-700 cursor-pointer'
          : ''
      } ${padClass} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
