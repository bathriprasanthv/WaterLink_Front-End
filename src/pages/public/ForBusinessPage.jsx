import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, CalendarClock, FileSpreadsheet } from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, MediaImage } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';

const FEATURES = [
  { icon: Building2, title: 'Multi-Location Management', desc: 'Manage water tankers, RO AMCs, and STP maintenance across apartments, factories, hotels, and campuses.' },
  { icon: CalendarClock, title: 'Recurring Supply Contracts', desc: 'Automate daily or weekly bulk water deliveries with SLA tracking and consolidated billing.' },
  { icon: FileSpreadsheet, title: 'Expense & Compliance Reports', desc: 'Export category-wise water spend, GST invoices, and lab test records for audits.' },
  { icon: Award, title: 'Supplier Performance Scorecards', desc: 'Compare vendors on on-time delivery rate, verified ratings, and total spend.' },
];

export default function ForBusinessPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <MediaImage
          src={SITE_IMAGES.forBusinessHero}
          fallbackSrc={SITE_IMAGES.businessBanner}
          alt="WaterLink Enterprise water management"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-aqua-900/75" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'For Business' }]} className="text-navy-300 mb-4" />
          <Badge variant="aqua" className="mb-3">WaterLink Enterprise & B2B</Badge>
          <h1 className="text-3xl sm:text-5xl font-display font-black mb-4">
            Water Management for Businesses & Apartments
          </h1>
          <p className="text-navy-200 max-w-2xl text-base mb-6">
            Built for apartment associations, factories, construction sites, hospitals, hotels, and agricultural enterprises.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Create Business Account
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">Talk to Enterprise Sales</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-display font-bold text-ink">{f.title}</h2>
                  <p className="text-sm text-ink-secondary mt-1">{f.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
