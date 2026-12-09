import { Check, CircleDot, Clock } from 'lucide-react';
import { BOOKING_STATUSES } from '../../utils/constants';

export function BookingStatusTracker({ currentStatus, timeline = [] }) {
  const currentIndex = BOOKING_STATUSES.indexOf(currentStatus);
  const isCancelled = currentStatus === 'Cancelled';

  return (
    <div className="space-y-4">
      {isCancelled && (
        <div className="rounded-card bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 p-3 text-sm text-red-800 dark:text-red-200 font-medium">
          This booking was cancelled. Check timeline details below for refund record.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2">
        {BOOKING_STATUSES.map((status, idx) => {
          const isCompleted = !isCancelled && idx < currentIndex;
          const isCurrent = !isCancelled && idx === currentIndex;
          return (
            <div
              key={status}
              className={`rounded-card p-2.5 border text-left transition-colors ${
                isCompleted
                  ? 'bg-aqua-50 border-aqua-300 dark:bg-aqua-950/40 dark:border-aqua-700'
                  : isCurrent
                  ? 'bg-navy-900 text-white border-navy-900 dark:bg-aqua-500 dark:text-navy-950 dark:border-aqua-400 shadow-soft'
                  : 'bg-surface-muted/40 border-surface-border text-ink-muted'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-[11px] font-bold opacity-80">#{idx + 1}</span>
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5 text-aqua-600 dark:text-aqua-300" />
                ) : isCurrent ? (
                  <CircleDot className="w-3.5 h-3.5" />
                ) : (
                  <Clock className="w-3.5 h-3.5 opacity-50" />
                )}
              </div>
              <p className="text-xs font-semibold leading-tight">{status}</p>
            </div>
          );
        })}
      </div>

      {timeline.length > 0 && (
        <div className="mt-4 border-l-2 border-aqua-400/60 pl-4 space-y-3">
          {timeline.map((item, i) => (
            <div key={`${item.status}-${i}`} className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-aqua-500 absolute -left-[21px] top-1.5 ring-4 ring-surface-card" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{item.status}</p>
                <span className="text-xs text-ink-muted">{item.timestamp}</span>
              </div>
              {item.note && <p className="text-xs text-ink-secondary mt-0.5">{item.note}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
