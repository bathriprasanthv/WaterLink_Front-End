import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function PaymentsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getInvoicesAndPayments({ customerId: user?.id })
      .then(setInvoices)
      .finally(() => setLoading(false));
  }, [user?.id]);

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
        <h1 className="text-2xl font-display font-black text-ink">Payments &amp; Invoices</h1>
        <p className="text-sm text-ink-secondary">Simulated escrow records and itemized GST-ready invoices.</p>
      </div>

      {invoices.length === 0 ? (
        <EmptyState title="No invoices yet" message="Completed and confirmed bookings generate invoices automatically." />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
                <tr>
                  <th className="py-2.5 pr-4">Invoice</th>
                  <th className="py-2.5 pr-4">Service</th>
                  <th className="py-2.5 pr-4">Provider</th>
                  <th className="py-2.5 pr-4">Amount</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {invoices.map((inv) => (
                  <tr key={inv.invoiceId}>
                    <td className="py-3 pr-4 font-mono text-xs text-ink">{inv.invoiceId}</td>
                    <td className="py-3 pr-4 text-ink">{inv.serviceTitle}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{inv.providerName}</td>
                    <td className="py-3 pr-4 font-semibold text-ink">{formatINR(inv.grossAmount)}</td>
                    <td className="py-3 pr-4"><Badge variant="aqua">{inv.paymentStatus}</Badge></td>
                    <td className="py-3">
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => toast.info('Invoice downloaded', `${inv.invoiceId}.pdf generated (simulated).`)}
                        leftIcon={<Download className="w-3.5 h-3.5" />}
                      >
                        PDF
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
