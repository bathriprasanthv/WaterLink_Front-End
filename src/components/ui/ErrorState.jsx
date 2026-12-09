import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export function ErrorState({
  title = 'Unable to load data',
  message = 'Something went wrong while fetching records.',
  onRetry,
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800/60 rounded-panel p-6 sm:p-8 text-center flex flex-col items-center ${className}`}
    >
      <div className="w-11 h-11 rounded-2xl bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300 flex items-center justify-center mb-3">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="text-base font-display font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink-secondary max-w-md mt-1">{message}</p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={onRetry}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Try Again
        </Button>
      )}
    </div>
  );
}
