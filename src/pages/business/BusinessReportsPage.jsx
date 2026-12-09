import { useEffect, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { Card, Spinner } from '../../components/ui';

export default function BusinessReportsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getBusinessAnalytics()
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
        <h1 className="text-2xl font-display font-black text-ink">Water Expense Reports</h1>
        <p className="text-sm text-ink-secondary">Monthly breakdown across bulk tankers, STP/RO maintenance, and lab testing.</p>
      </div>

      <Card>
        <h2 className="text-base font-display font-bold text-ink mb-4">Monthly Spend by Category (INR)</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.monthlySpend}>
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="tankers" name="Tankers" stackId="a" fill="#0ea5a4" />
              <Bar dataKey="maintenance" name="Maintenance" stackId="a" fill="#0f172a" />
              <Bar dataKey="testing" name="Lab Testing" stackId="a" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Month</th>
                <th className="py-2.5 pr-4">Tankers</th>
                <th className="py-2.5 pr-4">Maintenance</th>
                <th className="py-2.5 pr-4">Testing</th>
                <th className="py-2.5">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {data.monthlySpend.map((m) => (
                <tr key={m.month}>
                  <td className="py-3 pr-4 font-medium text-ink">{m.month}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{formatINR(m.tankers)}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{formatINR(m.maintenance)}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{formatINR(m.testing)}</td>
                  <td className="py-3 font-bold text-ink">{formatINR(m.tankers + m.maintenance + m.testing)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
