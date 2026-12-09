import { Breadcrumbs, Card } from '../../components/ui';
import { COMPLIANCE_NOTICES } from '../../utils/constants';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} className="text-navy-300 mb-3" />
          <h1 className="text-3xl font-display font-black">Privacy Policy</h1>
          <p className="text-xs text-navy-300 mt-1">Last updated: November 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Card className="space-y-6 text-sm text-ink-secondary leading-relaxed">
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">1. Information We Collect</h2>
            <p>
              We collect account profile details, service delivery addresses, quotation histories, and verification documents submitted by providers.
            </p>
          </section>
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">2. Demo Browser Storage</h2>
            <p>
              {COMPLIANCE_NOTICES.SIMULATED_PLATFORM} Data entered in this preview is stored locally in your browser&apos;s localStorage and is not transmitted to external servers.
            </p>
          </section>
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">3. How We Use Information</h2>
            <p>
              Details are used solely to match customer requirements with relevant service providers, generate invoices, and mediate disputes.
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
