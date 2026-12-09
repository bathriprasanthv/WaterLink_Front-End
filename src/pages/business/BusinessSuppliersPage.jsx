import { useEffect, useState } from 'react';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, RatingStars, Spinner } from '../../components/ui';

export default function BusinessSuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getBusinessAnalytics()
      .then((d) => setSuppliers(d.supplierScorecard))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Supplier Performance Scorecard</h1>
        <p className="text-sm text-ink-secondary">Track SLA adherence, completed jobs, and total contract spend.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Supplier</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 pr-4">Jobs</th>
                <th className="py-2.5 pr-4">On-Time SLA</th>
                <th className="py-2.5 pr-4">Rating</th>
                <th className="py-2.5">Total Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {suppliers.map((s) => (
                <tr key={s.providerName}>
                  <td className="py-3 pr-4 font-semibold text-ink">{s.providerName}</td>
                  <td className="py-3 pr-4"><Badge variant="aqua">{s.category}</Badge></td>
                  <td className="py-3 pr-4 text-ink-secondary">{s.jobs}</td>
                  <td className="py-3 pr-4 font-semibold text-emerald-600 dark:text-emerald-400">{s.onTimeRate}%</td>
                  <td className="py-3 pr-4"><RatingStars rating={s.avgRating} size="sm" showCount={false} /></td>
                  <td className="py-3 font-bold text-ink">{formatINR(s.totalSpend)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
