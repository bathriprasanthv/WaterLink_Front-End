import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Breadcrumbs({ items = [], className = '' }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-ink-muted ${className}`}>
      <Link to="/" className="inline-flex items-center gap-1 hover:text-ink transition-colors">
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label || idx} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
            {isLast || !item.to ? (
              <span className="font-medium text-ink">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-ink transition-colors">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
