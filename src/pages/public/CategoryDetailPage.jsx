import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { formatINR } from '../../utils/formatters';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  ErrorState,
  MediaImage,
} from '../../components/ui';
import { getServiceFallbackImage, getServiceImage } from '../../data/serviceImages';
import { CategoryIcon } from '../../components/marketplace/CategoryIcon';
import { ProviderCard } from '../../components/marketplace/ProviderCard';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      marketplaceService.getCategoryBySlug(slug),
      marketplaceService.getProviders({ category: slug }),
    ])
      .then(([cat, provs]) => {
        setCategory(cat);
        setProviders(provs);
      })
      .catch((err) => setError(err.message || 'Category not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <ErrorState
          title="Category not found"
          message={error || 'The requested water service category does not exist.'}
          action={{ label: 'All Services', onClick: () => (window.location.href = '/services') }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="relative overflow-hidden bg-navy-950 text-white py-14 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={getServiceImage(category.slug)}
          fallbackSrc={getServiceFallbackImage(category.slug)}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-900/60" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: category.name },
            ]}
            className="text-navy-300 mb-5"
          />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-aqua-500/20 border border-aqua-400/30 text-aqua-300 flex items-center justify-center shrink-0">
                <CategoryIcon name={category.icon} className="w-7 h-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="aqua">{category.commissionRange} Platform Commission</Badge>
                  <Badge variant="neutral">Starting {formatINR(category.startingPrice)} {category.unitLabel}</Badge>
                </div>
                <h1 className="text-3xl sm:text-4xl font-display font-black">{category.name}</h1>
                <p className="text-navy-200 text-sm sm:text-base mt-2 max-w-2xl">{category.description}</p>
              </div>
            </div>
            <Link to={`/customer/requests/new?category=${category.id}`}>
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Request Quotes
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {category.complianceNote && (
          <ComplianceBanner variant="warning" title="Category Compliance & Safety Notice">
            {category.complianceNote}
          </ComplianceBanner>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-display font-bold text-ink mb-4">Services Covered</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(category.services || []).map((svc) => (
                <div key={svc} className="flex items-center gap-2 text-sm text-ink-secondary">
                  <CheckCircle2 className="w-4 h-4 text-aqua-500 shrink-0" />
                  <span>{svc}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-display font-bold text-ink mb-4">Target Segments</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {(category.targetSegments || []).map((seg) => (
                <Badge key={seg} variant="info">{seg}</Badge>
              ))}
            </div>
            <div className="pt-4 border-t border-surface-border text-xs text-ink-secondary space-y-2">
              <div className="flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p>Compare multiple quotes transparently before confirming any booking.</p>
              </div>
              <Link to="/commission-policy" className="text-aqua-600 dark:text-aqua-400 font-semibold inline-block">
                View Commission Policy →
              </Link>
            </div>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-ink">
                Providers in {category.shortName}
              </h2>
              <p className="text-sm text-ink-secondary">
                {providers.length} matching provider{providers.length === 1 ? '' : 's'} across Tamil Nadu
              </p>
            </div>
            <Link to={`/providers?category=${category.id}`}>
              <Button variant="outline" size="sm">View All in Directory</Button>
            </Link>
          </div>

          {providers.length === 0 ? (
            <EmptyState
              title="No providers listed yet"
              message="Submit a service request and we will notify registered providers in your area."
              action={{ label: 'Submit Service Request', onClick: () => (window.location.href = '/customer/requests/new') }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
