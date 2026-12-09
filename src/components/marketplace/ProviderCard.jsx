import { CheckCircle2, Clock, MapPin, ShieldAlert, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/formatters';
import { getServiceFallbackImage, SERVICE_IMAGE_MAP } from '../../data/serviceImages';
import { Badge, Button, Card, MediaImage, RatingStars } from '../ui';

export function ProviderCard({ provider }) {
  const isVerified = provider.verificationStatus === 'Verified';
  const supportsPotable = (provider.waterTypesSupported || []).includes('potable');
  const supportsNonPotable = (provider.waterTypesSupported || []).includes('non-potable');
  const categoryPhoto = SERVICE_IMAGE_MAP[provider.primaryCategory];
  const cardImage =
    categoryPhoto && (!provider.image || provider.image.endsWith('.svg'))
      ? categoryPhoto
      : provider.image || categoryPhoto || getServiceFallbackImage(provider.primaryCategory);

  return (
    <Card hover padding="none" className="overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-navy-900 overflow-hidden">
        <MediaImage
          src={cardImage}
          fallbackSrc={getServiceFallbackImage(provider.primaryCategory)}
          alt={`${provider.name} — ${provider.providerType}`}
          label={provider.providerType}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/20" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {provider.isSponsored && (
            <Badge variant="sponsored" icon={<Sparkles className="w-3 h-3" />}>
              Sponsored
            </Badge>
          )}
          {isVerified ? (
            <Badge variant="success" icon={<CheckCircle2 className="w-3 h-3" />}>
              Verified
            </Badge>
          ) : (
            <Badge variant="neutral" icon={<ShieldAlert className="w-3 h-3" />}>
              {provider.verificationStatus}
            </Badge>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1 bg-navy-950/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-aqua-300" />
            {provider.city}
          </span>
          <span className="inline-flex items-center gap-1 bg-navy-950/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-aqua-300" />
            {provider.experienceYears} yrs exp
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-aqua-600 dark:text-aqua-400">
              {provider.providerType}
            </p>
            <h3 className="text-base font-display font-bold text-ink mt-0.5 line-clamp-1">
              {provider.name}
            </h3>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <RatingStars rating={provider.rating} count={provider.reviewCount} />
          <span className="text-xs text-ink-muted">{provider.completedJobs} jobs</span>
        </div>

        <p className="text-xs sm:text-sm text-ink-secondary mt-3 line-clamp-2 flex-1">
          {provider.description}
        </p>

        {(supportsPotable || supportsNonPotable || provider.labAccreditation) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {supportsPotable && <Badge variant="aqua">Potable (Drinking)</Badge>}
            {supportsNonPotable && <Badge variant="neutral">Non-Potable</Badge>}
            {provider.labAccreditation && <Badge variant="navy">Qualified Lab</Badge>}
          </div>
        )}

        <div className="mt-4 pt-3.5 border-t border-surface-border flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-muted">Starts from</p>
            <p className="text-base font-display font-bold text-ink">
              {formatINR(provider.startingPrice)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link to={`/providers/${provider.id}`}>
              <Button size="sm" variant="outline">
                View Profile
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
