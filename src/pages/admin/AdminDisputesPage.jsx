import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { accountService } from '../../services/accountService';
import { adminService } from '../../services/adminService';
import { Badge, Button, Card, Spinner } from '../../components/ui';

export default function AdminDisputesPage() {
  const { toast } = useToast();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getDisputes()
      .then(setDisputes)
      .finally(() => setLoading(false));
  }, []);

  const handleResolve = async (id, resolution) => {
    const updated = await adminService.resolveDispute(id, resolution);
    setDisputes((prev) => prev.map((d) => (d.id === id ? updated : d)));
    toast.success('Dispute resolved', `${id} marked as ${updated.status}.`);
  };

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
        <h1 className="text-2xl font-display font-black text-ink">Disputes &amp; Mediation</h1>
        <p className="text-sm text-ink-secondary">Review and resolve customer-provider escalations.</p>
      </div>

      <div className="space-y-3">
        {disputes.map((d) => (
          <Card key={d.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-ink-muted">{d.id} · {d.bookingId}</span>
                <Badge variant={d.status.startsWith('Resolved') ? 'success' : 'warning'}>{d.status}</Badge>
              </div>
              <h2 className="text-base font-display font-bold text-ink">{d.reason}</h2>
              <p className="text-xs text-ink-secondary mt-0.5">{d.description}</p>
            </div>
            {!d.status.startsWith('Resolved') && (
              <div className="flex gap-2 shrink-0">
                <Button
                  size="xs"
                  onClick={() => handleResolve(d.id, 'Partial Refund Issued')}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                >
                  Resolve &amp; Refund
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
