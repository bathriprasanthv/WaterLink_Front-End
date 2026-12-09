import { ShieldAlert, ShieldCheck } from 'lucide-react';

export function ComplianceBanner({ variant = 'info', title, children, className = '' }) {
  const isWarning = variant === 'warning';
  const Icon = isWarning ? ShieldAlert : ShieldCheck;

  return (
    <div
      className={`rounded-card border p-3.5 sm:p-4 flex items-start gap-3 text-xs sm:text-sm ${
        isWarning
          ? 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-900/25 dark:border-amber-700/60 dark:text-amber-100'
          : 'bg-aqua-50/70 border-aqua-200 text-navy-900 dark:bg-aqua-950/40 dark:border-aqua-800/70 dark:text-aqua-100'
      } ${className}`}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
