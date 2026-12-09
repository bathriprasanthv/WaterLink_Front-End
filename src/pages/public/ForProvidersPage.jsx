import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, Inbox, ShieldCheck, Wallet } from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, MediaImage } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';
import { PROVIDER_TYPES } from '../../utils/constants';

const BENEFITS = [
  { icon: Inbox, title: 'Direct Customer Enquiries', desc: 'Receive structured requests with exact water type, volume, and site location — no cold calling.' },
  { icon: ShieldCheck, title: 'Earn Document Verification', desc: 'Build trust with customers through genuine compliance verification — never locked behind paid tiers.' },
  { icon: Wallet, title: 'Predictable Settlements', desc: 'Transparent commission schedule and clear payout tracking for every completed booking.' },
  { icon: BarChart3, title: 'Analytics & Fleet Tools', desc: 'Track enquiry-to-booking conversion, monthly revenue, and recurring contracts.' },
];

export default function ForProvidersPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={SITE_IMAGES.forProvidersHero}
          fallbackSrc={SITE_IMAGES.placeholder}
          alt="WaterLink service providers"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-aqua-900/75" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'For Providers' }]} className="text-navy-300 mb-4" />
          <Badge variant="aqua" className="mb-3">Grow Your Water Business</Badge>
          <h1 className="text-3xl sm:text-5xl font-display font-black mb-4">
            Partner with WaterLink
          </h1>
          <p className="text-navy-200 max-w-2xl text-base mb-6">
            Join tanker operators, borewell contractors, plumbers, RO specialists, testing labs, and STP/ETP companies across Tamil Nadu.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register/provider">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Register as Provider
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" size="lg">View Provider Plans</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <Card key={b.title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-display font-bold text-ink">{b.title}</h2>
                  <p className="text-sm text-ink-secondary mt-1">{b.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <Card>
          <h2 className="text-lg font-display font-bold text-ink mb-4">20+ Supported Provider Types</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {PROVIDER_TYPES.map((pt) => (
              <div key={pt} className="flex items-center gap-2 text-xs sm:text-sm text-ink-secondary">
                <CheckCircle2 className="w-4 h-4 text-aqua-500 shrink-0" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
