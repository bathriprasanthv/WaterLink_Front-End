import { Star } from 'lucide-react';

export function RatingStars({ rating = 0, count, interactive = false, onChange, size = 'sm' }) {
  const iconSize = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const rounded = Math.round(Number(rating) * 2) / 2;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(rounded);
          if (interactive) {
            return (
              <button
                key={star}
                type="button"
                onClick={() => onChange?.(star)}
                className="p-0.5 transition-transform hover:scale-110"
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  className={`${iconSize} ${
                    star <= rating
                      ? 'fill-aqua-500 text-aqua-500'
                      : 'text-surface-border fill-transparent'
                  }`}
                />
              </button>
            );
          }
          return (
            <Star
              key={star}
              className={`${iconSize} ${
                filled ? 'fill-aqua-500 text-aqua-500' : 'text-surface-border fill-transparent'
              }`}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-ink">{Number(rating).toFixed(1)}</span>
      {count !== undefined && <span className="text-xs text-ink-muted">({count})</span>}
    </div>
  );
}
