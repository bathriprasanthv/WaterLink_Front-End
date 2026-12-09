import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MediaImage } from '../ui/MediaImage';
import { CategoryIcon } from './CategoryIcon';
import { getServiceImage, getServiceFallbackImage } from '../../data/serviceImages';

/**
 * Reusable ServiceCard — used on Home, /services, request wizard, dashboards.
 *
 * Props:
 *  - category: { slug, shortName, name, icon, tagline }
 *  - variant: 'compact' (home grid) | 'detailed' (services page) | 'selectable' (wizard)
 *  - selected: boolean (for selectable variant)
 *  - onSelect: fn (for selectable variant)
 *  - linkTo: override link target (defaults to /services/:slug)
 */
export function ServiceCard({
  category,
  variant = 'compact',
  selected = false,
  onSelect,
  linkTo,
  className = '',
}) {
  const slug = category.slug || category.id;
  const image = getServiceImage(slug);
  const fallback = getServiceFallbackImage(slug);
  const to = linkTo || `/services/${slug}`;
  const isSelectable = variant === 'selectable';

  // For STP / ETP (slug === 'treatment'), crop out visible third-party watermark/logo with object-position and zoom
  const isTreatment = slug === 'treatment';

  const inner = (
    <>
      {/* Image container with 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
        <MediaImage
          src={image}
          fallbackSrc={fallback}
          alt={`${category.name || category.shortName} — WaterLink service category`}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.06] ${
            isTreatment ? 'object-[center_85%] scale-[1.12]' : 'object-center'
          }`}
        />

        {/* If treatment/STP image, overlay top-right corner to completely conceal any watermark */}
        {isTreatment && (
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-36 h-14 pointer-events-none bg-gradient-to-bl from-navy-950/95 via-navy-950/60 to-transparent"
          />
        )}

        {/* Bottom gradient overlay — transparent to about 85% dark navy, covers lower 55% */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(6,22,41,0.88) 0%, rgba(6,22,41,0.55) 35%, rgba(6,22,41,0.12) 55%, transparent 100%)',
          }}
        />

        {/* Icon chip + Title + Description at bottom */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-1.5 z-10">
          <div className="flex items-center gap-2.5">
            {/* Frosted teal icon chip */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm"
              style={{
                background: 'rgba(14,165,164,0.85)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
              }}
            >
              <CategoryIcon name={category.icon} className="w-4 h-4 text-white" />
            </div>
            <span
              className="text-sm font-display font-semibold text-white leading-tight line-clamp-1"
              style={{ textShadow: '0 1px 4px rgba(6,22,41,0.5)' }}
            >
              {category.shortName || category.name}
            </span>
          </div>
          {/* One short description line in white at 80% opacity */}
          {(category.tagline || category.description) && (
            <p
              className="text-xs text-white/80 leading-snug line-clamp-1 pl-[42px]"
              style={{ textShadow: '0 1px 3px rgba(6,22,41,0.45)' }}
            >
              {category.tagline || category.description}
            </p>
          )}
        </div>

        {/* Hover arrow that slides in at bottom-right */}
        <div className="absolute bottom-3 right-3 z-10 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
          <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        {/* Selected overlay for selectable variant */}
        {isSelectable && selected && (
          <div className="absolute inset-0 bg-aqua-500/20 border-2 border-aqua-400 rounded-[20px] pointer-events-none z-20" />
        )}
      </div>
    </>
  );

  const baseClasses = `group relative overflow-hidden rounded-[20px] border shadow-soft transition-all duration-[250ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-offset-2 ${
    selected
      ? 'border-aqua-400 shadow-glow'
      : 'border-surface-border hover:border-aqua-400 hover:shadow-elevated hover:-translate-y-1'
  } ${className}`;

  if (isSelectable) {
    return (
      <button
        type="button"
        onClick={() => onSelect?.(category)}
        className={`${baseClasses} text-left cursor-pointer w-full block`}
        aria-pressed={selected}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link to={to} className={`${baseClasses} block`}>
      {inner}
    </Link>
  );
}

/**
 * CTA card for the 12th grid slot: "Can't find your service?"
 */
export function ServiceCardCTA({ className = '' }) {
  return (
    <Link
      to="/customer/requests/new"
      className={`group relative overflow-hidden rounded-[20px] border border-aqua-400/50 shadow-soft transition-all duration-[250ms] hover:shadow-elevated hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-offset-2 block ${className}`}
    >
      <div
        className="relative aspect-[4/3] w-full flex flex-col items-center justify-center text-center px-4 gap-3"
        style={{
          background:
            'linear-gradient(135deg, rgb(14,165,164) 0%, rgb(11,132,135) 50%, rgb(10,37,64) 100%)',
        }}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-white" />
        </div>
        <div>
          <p
            className="text-sm font-display font-bold text-white leading-snug"
            style={{ textShadow: '0 1px 4px rgba(6,22,41,0.4)' }}
          >
            Can&apos;t find your service?
          </p>
          <p className="text-xs text-white/75 mt-1">Post a custom requirement</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold text-white border border-white/20 group-hover:bg-white/30 transition-colors">
          Get Started <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}
