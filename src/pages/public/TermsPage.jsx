import { Breadcrumbs, Card } from '../../components/ui';
import { COMPLIANCE_NOTICES } from '../../utils/constants';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]} className="text-navy-300 mb-3" />
          <h1 className="text-3xl font-display font-black">Terms of Service</h1>
          <p className="text-xs text-navy-300 mt-1">Last updated: November 2026 · Demo Marketplace Terms</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Card className="space-y-6 text-sm text-ink-secondary leading-relaxed">
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">1. Platform Role</h2>
            <p>
              WaterLink operates as a multi-vendor marketplace connecting customers with independent water service providers, tanker operators, borewell contractors, technicians, and testing laboratories.
            </p>
          </section>
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">2. Potable vs. Non-Potable Water</h2>
            <p>{COMPLIANCE_NOTICES.POTABLE_VS_NON_POTABLE} {COMPLIANCE_NOTICES.NO_SAFETY_CLAIM}</p>
          </section>
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">3. Verification &amp; Subscriptions</h2>
            <p>{COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}</p>
          </section>
          <section>
            <h2 className="text-base font-display font-bold text-ink mb-2">4. Commissions &amp; Cancellations</h2>
            <p>{COMPLIANCE_NOTICES.COMMISSION_TRANSPARENCY} Cancellations prior to provider dispatch qualify for simulated escrow refund processing.</p>
          </section>
        </Card>
      </div>
    </div>
  );
}
