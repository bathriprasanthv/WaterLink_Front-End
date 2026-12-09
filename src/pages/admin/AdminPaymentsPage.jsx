import { useEffect, useState } from 'react';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminPaymentsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getInvoicesAndPayments()
      .then(setRows)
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
        <h1 className="text-2xl font-display font-black text-ink">Payments, Escrow &amp; Refunds</h1>
        <p className="text-sm text-ink-secondary">Platform-wide simulated payment ledger and commission breakdown.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Invoice</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Provider</th>
                <th className="py-2.5 pr-4">Gross</th>
                <th className="py-2.5 pr-4">Commission</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {rows.map((r) => (
                <tr key={r.invoiceId}>
                  <td className="py-3 pr-4 font-mono text-xs text-ink">{r.invoiceId}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{r.customerName}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{r.providerName}</td>
                  <td className="py-3 pr-4 font-semibold text-ink">{formatINR(r.grossAmount)}</td>
                  <td className="py-3 pr-4 text-aqua-600 dark:text-aqua-400">{formatINR(r.commissionAmount)}</td>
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
