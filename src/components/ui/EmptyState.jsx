import { Inbox } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  icon: Icon = Inbox,
  title = 'No records found',
  description,
  message,
  actionLabel,
  onAction,
  action,
  className = '',
}) {
  const desc = description || message || 'Try adjusting your filters or create a new entry.';
  const btnLabel = actionLabel || action?.label;
  const btnFn = onAction || action?.onClick;

  return (
    <div
      className={`bg-surface-card border border-dashed border-surface-border rounded-panel p-8 sm:p-10 text-center flex flex-col items-center justify-center ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-aqua-50 dark:bg-aqua-900/40 text-aqua-600 dark:text-aqua-300 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-base sm:text-lg font-display font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink-secondary max-w-md mt-1.5">{desc}</p>
      {btnLabel && btnFn && (
        <Button className="mt-5" onClick={btnFn}>
          {btnLabel}
        </Button>
      )}
    </div>
  );
}
