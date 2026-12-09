import { Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Logo({ to = '/', inverted = false, className = '' }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2.5 group shrink-0 ${className}`}>
      <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy-900 to-aqua-500 text-white flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
        <Droplets className="w-5 h-5" />
      </span>
      <span
        className={`font-display font-extrabold text-lg tracking-tight leading-none whitespace-nowrap ${
          inverted ? 'text-white' : 'text-ink'
        }`}
      >
        Water<span className="text-aqua-500">Link</span>
      </span>
    </Link>
  );
}
