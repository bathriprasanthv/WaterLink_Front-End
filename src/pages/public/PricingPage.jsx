import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { Badge, Breadcrumbs, Button, Card, MediaImage, Spinner, Tabs } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';
import { CommissionCalculator } from '../../components/marketplace/CommissionCalculator';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';
import { COMPLIANCE_NOTICES } from '../../utils/constants';

export default function PricingPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('providers');

  useEffect(() => {
    marketplaceService
      .getPlansAndPricing()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={SITE_IMAGES.pricingHero}
          fallbackSrc={SITE_IMAGES.placeholder}
          alt="WaterLink transparent pricing"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-navy-800/75" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} className="text-navy-300 mb-4" />
          <Badge variant="aqua" className="mb-3">Transparent Marketplace Economics</Badge>
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">Plans &amp; Commission Pricing</h1>
          <p className="text-navy-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Free basic access for households and independent providers. Optional paid tiers unlock fleet, analytics, and multi-location enterprise tools.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <ComplianceBanner variant="info" title="No Pay-to-Verify Policy">
          {COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}
        </ComplianceBanner>

        <Tabs
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'providers', label: 'Provider Plans' },
            { id: 'customers', label: 'Customer & Business Plans' },
            { id: 'commissions', label: 'Commission Schedule' },
          ]}
        />

        {tab === 'providers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {data.providerPlans.map((plan) => {
              const isRecommended = plan.popular;
              return (
                <Card
                  key={plan.id}
                  className={`flex flex-col relative transition-all duration-normal ${
                    isRecommended
                      ? 'border-aqua-500 ring-2 ring-aqua-500/30 shadow-elevated bg-aqua-50/15 dark:bg-aqua-950/20 lg:-translate-y-1'
                      : 'border-surface-border'
                  }`}
                >
                  {isRecommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-aqua-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        <Sparkles className="w-3 h-3" /> Recommended
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 mb-3 mt-1">
                    <h2 className="text-lg font-display font-bold text-ink">{plan.name}</h2>
                    {plan.badge && !isRecommended && (
                      <Badge variant="neutral">{plan.badge}</Badge>
                    )}
                  </div>
                  <p className="text-3xl font-display font-black text-ink mb-2">{plan.priceLabel}</p>
                  <p className="text-xs text-ink-secondary mb-4 min-h-[32px]">{plan.description}</p>

                  <ul className="space-y-2 text-xs text-ink-secondary flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-aqua-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.note && (
                    <p className="text-[11px] text-ink-muted italic mb-4 border-t border-surface-border pt-3">
                      {plan.note}
                    </p>
                  )}

                  <Link to="/register/provider" className="mt-auto block">
                    <Button
                      variant={isRecommended ? 'primary' : 'outline'}
                      fullWidth
                      size="sm"
                    >
                      Get Started
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}

        {tab === 'customers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {data.customerPlans.map((plan) => {
              const isRecommended = plan.popular;
              return (
                <Card
                  key={plan.id}
                  className={`flex flex-col relative transition-all duration-normal ${
                    isRecommended
                      ? 'border-aqua-500 ring-2 ring-aqua-500/30 shadow-elevated bg-aqua-50/15 dark:bg-aqua-950/20 lg:-translate-y-1'
                      : 'border-surface-border'
                  }`}
                >
                  {isRecommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-aqua-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        <Sparkles className="w-3 h-3" /> Recommended
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 mb-3 mt-1">
                    <h2 className="text-lg font-display font-bold text-ink">{plan.name}</h2>
                    {plan.badge && !isRecommended && (
                      <Badge variant="neutral">{plan.badge}</Badge>
                    )}
                  </div>
                  <p className="text-3xl font-display font-black text-ink mb-2">{plan.priceLabel}</p>
                  <p className="text-xs text-ink-secondary mb-4 min-h-[32px]">{plan.description}</p>

                  <ul className="space-y-2 text-xs text-ink-secondary flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-aqua-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={plan.id.includes('business') ? '/for-business' : '/register'} className="mt-auto block">
                    <Button
                      variant={isRecommended ? 'primary' : 'outline'}
                      fullWidth
                      size="sm"
                    >
                      {plan.price === 0 ? 'Sign Up Free' : 'Choose Plan'}
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}

        {tab === 'commissions' && (
          <div className="space-y-8">
            <CommissionCalculator />
          </div>
        )}
      </div>
    </div>
  );
}
