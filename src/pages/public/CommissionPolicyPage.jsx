import { Breadcrumbs, Card } from '../../components/ui';
import { CommissionCalculator } from '../../components/marketplace/CommissionCalculator';
import { COMMISSION_SCHEDULE, COMPLIANCE_NOTICES } from '../../utils/constants';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

export default function CommissionPolicyPage() {
  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Commission Policy' }]} className="text-navy-300 mb-3" />
          <h1 className="text-3xl font-display font-black">Commission &amp; Fee Transparency Policy</h1>
          <p className="text-navy-200 text-sm mt-1">Zero hidden markups — every fee is disclosed before booking confirmation.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <ComplianceBanner variant="info" title="Upfront Disclosure Guarantee">
          {COMPLIANCE_NOTICES.COMMISSION_TRANSPARENCY}
        </ComplianceBanner>

        <CommissionCalculator />

        <Card>
          <h2 className="text-lg font-display font-bold text-ink mb-4">Standard Category Commission Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
                <tr>
                  <th className="py-2.5 pr-4">Service Category</th>
                  <th className="py-2.5 pr-4">Policy Range</th>
                  <th className="py-2.5">Standard Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {COMMISSION_SCHEDULE.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 pr-4 font-medium text-ink">{row.category}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{row.minRate}% – {row.maxRate}%</td>
                    <td className="py-3 font-semibold text-aqua-600 dark:text-aqua-400">{row.defaultRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
