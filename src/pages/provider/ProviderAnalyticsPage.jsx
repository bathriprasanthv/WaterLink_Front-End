import { useEffect, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { accountService } from '../../services/accountService';
import { Card, Spinner } from '../../components/ui';

export default function ProviderAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getProviderAnalytics()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Business Analytics</h1>
        <p className="text-sm text-ink-secondary">Monthly revenue trends and enquiry-to-closure funnel.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Monthly Gross vs Net Revenue (INR)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyRevenue}>
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="gross" name="Gross" fill="#0ea5a4" radius={[6, 6, 0, 0]} />
                <Bar dataKey="net" name="Net" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Conversion Funnel</h2>
          <div className="space-y-3">
            {data.conversionFunnel.map((item) => (
              <div key={item.stage} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-ink">{item.stage}</span>
                  <span className="text-ink-secondary">{item.count}</span>
                </div>
                <div className="h-2.5 rounded-full bg-surface-muted overflow-hidden">
                  <div
                    className="h-full bg-aqua-500 rounded-full"
                    style={{ width: `${Math.min(100, Math.round((item.count / 48) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
