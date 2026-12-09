import { Link } from 'react-router-dom';
import { Droplets, ShieldCheck, Target, Users } from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, MediaImage } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';
import { APP_TAGLINE } from '../../utils/constants';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={SITE_IMAGES.aboutHero}
          fallbackSrc={SITE_IMAGES.placeholder}
          alt="WaterLink conservation and mission"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-navy-800/75" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} className="text-navy-300 mb-4" />
          <Badge variant="aqua" className="mb-3">{APP_TAGLINE}</Badge>
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">About WaterLink</h1>
          <p className="text-navy-200 max-w-2xl text-sm sm:text-base">
            Unifying fragmented water supply, infrastructure, purification, testing, and conservation services into one transparent digital ecosystem.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center mb-3">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-display font-bold text-ink mb-2">Our Vision</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              To become India&apos;s single trusted destination for discovering, booking, and managing every water-related service — starting with Tamil Nadu&apos;s households, apartments, farms, and industries.
            </p>
          </Card>

          <Card>
            <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center mb-3">
              <Droplets className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-display font-bold text-ink mb-2">Our Mission</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Simplify water supply, borewell infrastructure, plumbing, and wastewater management by connecting customers with document-verified providers and upfront pricing.
            </p>
          </Card>
        </div>

        <Card className="space-y-4">
          <h2 className="text-xl font-display font-bold text-ink">Core Trust Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-ink-secondary">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-aqua-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-ink">Potable vs. Non-Potable Clarity</p>
                <p>Drinking water is always separated from utility, construction, and borewell water.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-aqua-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-ink">Merit-Based Verification</p>
                <p>Verification badges are earned solely via document review — never purchased.</p>
              </div>
            </div>
          </div>
          <div className="pt-2">
            <Link to="/services">
              <Button variant="primary" size="sm">Explore All 11 Categories</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
