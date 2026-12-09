import { isValidElement } from 'react';
import { Card } from './Card';

export function StatCard({ label, value, hint, icon, trend, accent = 'aqua', className = '' }) {
  const accentBg =
    accent === 'navy'
      ? 'bg-navy-100 text-navy-800 dark:bg-navy-800 dark:text-navy-100'
      : accent === 'amber'
      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200'
      : accent === 'emerald'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200'
      : 'bg-aqua-50 text-aqua-600 dark:bg-aqua-900/50 dark:text-aqua-300';

  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className="w-5 h-5" />;
  };

  return (
    <Card padding="none" className={`p-5 sm:p-6 flex items-start justify-between gap-4 ${className}`}>
      <div className="min-w-0 space-y-1.5">
        <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider">{label}</p>
        <p className="text-2xl sm:text-[28px] leading-tight font-display font-bold text-ink truncate">
          {value}
        </p>
        {trend && (
          <p className="text-xs font-semibold text-aqua-600 dark:text-aqua-300">{trend}</p>
        )}
        {!trend && hint && (
          <p className="text-xs text-ink-secondary truncate">{hint}</p>
        )}
      </div>
      {icon && (
        <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${accentBg}`}>
          {renderIcon()}
        </div>
      )}
    </Card>
  );
}
