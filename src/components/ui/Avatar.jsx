export function Avatar({ name = 'WL', initials, size = 'md', className = '' }) {
  const computed =
    initials ||
    name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  const sizeClass = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-16 h-16 text-lg',
  }[size];

  return (
    <div
      aria-label={name}
      className={`rounded-full bg-gradient-to-br from-navy-800 to-aqua-600 text-white font-display font-bold flex items-center justify-center shrink-0 select-none ${sizeClass} ${className}`}
    >
      {computed}
    </div>
  );
}
