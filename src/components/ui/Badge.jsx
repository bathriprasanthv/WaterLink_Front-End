const BADGE_VARIANTS = {
  navy: 'bg-navy-100 text-navy-800 dark:bg-navy-800 dark:text-navy-100',
  aqua: 'bg-aqua-100 text-aqua-800 dark:bg-aqua-900/60 dark:text-aqua-200',
  info: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  sponsored:
    'bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700/60',
  warning:
    'bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700/60',
  success:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
  danger:
    'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  neutral:
    'bg-surface-muted text-ink-secondary border border-surface-border',
};

export function Badge({ children, variant = 'neutral', icon, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}

const BOOKING_STATUS_VARIANT = {
  'Request received': 'neutral',
  'Quotation submitted': 'info',
  'Booking confirmed': 'aqua',
  'Provider assigned': 'navy',
  'Service scheduled': 'navy',
  'Work started': 'aqua',
  'Service completed': 'success',
  'Customer confirmation pending': 'warning',
  Closed: 'success',
  Cancelled: 'danger',
};

export function bookingStatusVariant(status) {
  return BOOKING_STATUS_VARIANT[status] || 'neutral';
}

export function verificationStatusVariant(status) {
  if (status === 'Verified') return 'success';
  if (status === 'Pending') return 'warning';
  if (status === 'Rejected' || status === 'Suspended' || status === 'Expired') return 'danger';
  return 'neutral';
}
