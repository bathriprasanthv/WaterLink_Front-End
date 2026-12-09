import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage = 1, totalPages = 1, onPageChange, className = '' }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`}>
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="h-9 w-9 rounded-lg border border-surface-border flex items-center justify-center text-ink-secondary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={`h-9 min-w-[36px] px-2.5 rounded-lg text-sm font-medium transition-colors ${
            p === currentPage
              ? 'bg-navy-900 text-white dark:bg-aqua-500 dark:text-navy-950'
              : 'border border-surface-border text-ink-secondary hover:bg-surface-muted'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="h-9 w-9 rounded-lg border border-surface-border flex items-center justify-center text-ink-secondary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
