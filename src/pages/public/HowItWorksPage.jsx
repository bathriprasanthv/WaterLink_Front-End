import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Droplets,
  Scale,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, MediaImage } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';

const STEPS = [
  {
    num: '01',
    icon: Droplets,
    title: 'Select Your Water Service',
    desc: 'Choose from 11 specialized categories: tankers, borewell drilling, plumbing, tank cleaning, RO repair, lab testing, or STP/ETP.',
  },
  {
    num: '02',
    icon: ClipboardList,
    title: 'Submit Requirement Details',
    desc: 'Specify potable vs. non-potable water, quantity, site location, and preferred delivery or service slot.',
  },
  {
    num: '03',
    icon: Scale,
    title: 'Compare Verified Quotations',
    desc: 'Receive itemized quotes from document-verified providers. Platform commission is displayed upfront before you book.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Book & Track 9-Stage Progress',
    desc: 'Pay via simulated escrow and follow every milestone from provider assignment to completion evidence upload.',
  },
  {
    num: '05',
    icon: Star,
    title: 'Confirm & Rate Your Experience',
    desc: 'Release settlement after verifying service completion and leave a transaction-verified review.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={SITE_IMAGES.howItWorksHero}
          fallbackSrc={SITE_IMAGES.placeholder}
          alt="How WaterLink works"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-navy-800/75" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'How It Works' }]} className="text-navy-300 mb-4" />
          <Badge variant="aqua" className="mb-3">End-to-End Workflow</Badge>
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">How WaterLink Works</h1>
          <p className="text-navy-200 max-w-2xl text-sm sm:text-base">
            From emergency water tankers to industrial STP contracts — discover how WaterLink brings transparency and reliability to water services.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-4">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.num} className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-2xl font-display font-black text-aqua-500 w-10">{s.num}</span>
                  <div className="w-12 h-12 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-display font-bold text-ink">{s.title}</h2>
                  <p className="text-sm text-ink-secondary mt-1">{s.desc}</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 hidden sm:block shrink-0" />
              </Card>
            );
          })}
        </div>

        <Card className="bg-gradient-to-r from-navy-900 to-aqua-900 text-white border-0 flex flex-col sm:flex-row items-center justify-between gap-4 p-8">
          <div>
            <h2 className="text-xl font-display font-bold">Ready to book your first water service?</h2>
            <p className="text-sm text-navy-200 mt-1">Browse verified providers or submit a custom quote request in 2 minutes.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/providers">
              <Button variant="secondary">Browse Providers</Button>
            </Link>
            <Link to="/customer/requests/new">
              <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>Request Quote</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
