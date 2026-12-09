import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { COMPLIANCE_NOTICES } from '../../utils/constants';
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardSkeleton,
  ErrorState,
  MediaImage,
  RatingStars,
} from '../../components/ui';
import { getProviderImage, getServiceFallbackImage, getServiceImage } from '../../data/images';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

export default function ProviderProfilePage() {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      marketplaceService.getProviderById(id),
      accountService.getReviews({ providerId: id }),
    ])
      .then(([prov, revs]) => {
        setProvider(prov);
        setReviews(revs);
      })
      .catch((err) => setError(err.message || 'Provider not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <CardSkeleton />
      </div>
    );
  }

  if (error || !provider) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <ErrorState
          title="Provider profile not found"
          message={error || 'This provider profile is unavailable.'}
          action={{ label: 'Browse Providers', onClick: () => (window.location.href = '/providers') }}
        />
      </div>
    );
  }

  const isVerified = provider.verificationStatus === 'Verified';

  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="relative overflow-hidden bg-navy-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={getServiceImage(provider.primaryCategory)}
          fallbackSrc={getServiceFallbackImage(provider.primaryCategory)}
          alt={provider.providerType}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Providers', href: '/providers' },
              { label: provider.name },
            ]}
            className="text-navy-300 mb-5"
          />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-navy-800 border border-white/10 shrink-0">
                <MediaImage
                  src={getProviderImage(provider)}
                  fallbackSrc={getServiceFallbackImage(provider.primaryCategory)}
                  alt={provider.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {provider.isSponsored && (
                    <Badge variant="sponsored" icon={<Sparkles className="w-3 h-3" />}>Sponsored</Badge>
                  )}
                  {isVerified ? (
                    <Badge variant="success" icon={<CheckCircle2 className="w-3 h-3" />}>Document Verified</Badge>
                  ) : (
                    <Badge variant="warning" icon={<ShieldAlert className="w-3 h-3" />}>{provider.verificationStatus}</Badge>
                  )}
                  {provider.availableNow && <Badge variant="aqua">Available Today</Badge>}
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-black">{provider.name}</h1>
                <p className="text-sm text-navy-200 mt-1">{provider.providerType} · {provider.experienceYears} yrs experience</p>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-navy-200">
                  <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-aqua-300" /> {provider.city}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-aqua-300" /> Response: {provider.responseTime}</span>
                  <RatingStars rating={provider.rating} count={provider.reviewCount} size="sm" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link to={`/customer/requests/new?provider=${provider.id}`}>
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Request Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <ComplianceBanner variant="info" title="Water Quality & Verification Policy">
          {COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID} {COMPLIANCE_NOTICES.NO_SAFETY_CLAIM}
        </ComplianceBanner>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h2 className="text-lg font-display font-bold text-ink mb-2">About This Provider</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{provider.description}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-surface-border text-sm">
                <div>
                  <p className="text-xs text-ink-muted">Starting Price</p>
                  <p className="font-bold text-ink">{formatINR(provider.startingPrice)} <span className="text-xs font-normal text-ink-secondary">{provider.unitLabel}</span></p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">Completed Jobs</p>
                  <p className="font-bold text-ink">{provider.completedJobs || 0}+</p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">Plan Tier</p>
                  <p className="font-bold text-ink">{provider.plan || 'Standard'}</p>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-display font-bold text-ink mb-4">Services & Water Types</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {(provider.waterTypesSupported || []).map((wt) => (
                  <Badge key={wt} variant={wt === 'potable' ? 'aqua' : 'neutral'} icon={<Droplets className="w-3 h-3" />}>
                    {wt === 'potable' ? 'Potable (Drinking) Water' : 'Non-Potable Utility Water'}
                  </Badge>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(provider.servicesOffered || []).map((svc) => (
                  <div key={svc} className="flex items-center gap-2 text-sm text-ink-secondary">
                    <CheckCircle2 className="w-4 h-4 text-aqua-500 shrink-0" />
                    <span>{svc}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-display font-bold text-ink mb-4">
                Verified Customer Reviews ({reviews.length})
              </h2>
              {reviews.length === 0 ? (
                <p className="text-sm text-ink-secondary">No reviews yet. Reviews are unlocked only after completed bookings.</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="pb-4 border-b border-surface-border last:border-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={rev.customerName} size="sm" />
                          <div>
                            <p className="text-sm font-semibold text-ink">{rev.customerName}</p>
                            <p className="text-xs text-ink-muted">{rev.city} · {rev.createdAt}</p>
                          </div>
                        </div>
                        <RatingStars rating={rev.rating} size="sm" showCount={false} />
                      </div>
                      <p className="text-sm text-ink-secondary mt-2">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="text-base font-display font-bold text-ink mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-aqua-500" />
                Service Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {(provider.serviceAreas || []).map((area) => (
                  <Badge key={area} variant="neutral">{area}</Badge>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-base font-display font-bold text-ink mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-aqua-500" />
                Compliance & Documents
              </h3>
              <ul className="space-y-2 text-xs text-ink-secondary">
                {(provider.documents || ['Business Registration', 'Identity Proof', 'Service License']).map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{typeof doc === 'string' ? doc : doc.name}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
