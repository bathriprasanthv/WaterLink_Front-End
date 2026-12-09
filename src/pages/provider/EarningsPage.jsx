import { useEffect, useState } from 'react';
import { Wallet } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, Spinner, StatCard } from '../../components/ui';

export default function EarningsPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getInvoicesAndPayments({ providerId: user?.providerId })
      .then(setRows)
      .finally(() => setLoading(false));
  }, [user?.providerId]);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const gross = rows.reduce((s, r) => s + r.grossAmount, 0);
  const fees = rows.reduce((s, r) => s + r.commissionAmount, 0);
  const net = rows.reduce((s, r) => s + r.providerNet, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Earnings &amp; Settlements</h1>
        <p className="text-sm text-ink-secondary">Gross booking revenue, transparent platform commission, and net payouts.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Gross Earnings" value={formatINR(gross)} icon={Wallet} accent="aqua" />
        <StatCard label="Platform Commission" value={formatINR(fees)} accent="amber" />
        <StatCard label="Net Settlement" value={formatINR(net)} accent="emerald" />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Booking</th>
                <th className="py-2.5 pr-4">Service</th>
                <th className="py-2.5 pr-4">Gross</th>
                <th className="py-2.5 pr-4">Commission</th>
                <th className="py-2.5 pr-4">Net Payout</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {rows.map((r) => (
                <tr key={r.invoiceId}>
                  <td className="py-3 pr-4 font-mono text-xs text-ink">{r.bookingId}</td>
                  <td className="py-3 pr-4 text-ink">{r.serviceTitle}</td>
                  <td className="py-3 pr-4 text-ink">{formatINR(r.grossAmount)}</td>
                  <td className="py-3 pr-4 text-ink-secondary">-{formatINR(r.commissionAmount)} ({r.commissionRate}%)</td>
                  <td className="py-3 pr-4 font-semibold text-aqua-600 dark:text-aqua-400">{formatINR(r.providerNet)}</td>
                  <td className="py-3"><Badge variant="aqua">{r.paymentStatus}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
