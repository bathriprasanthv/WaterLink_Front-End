import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { adminService } from '../../services/adminService';
import { Badge, Button, Card, Spinner } from '../../components/ui';

export default function AdminVerificationPage() {
  const { toast } = useToast();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getAllProvidersForAdmin()
      .then(setProviders)
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (id, status) => {
    const updated = await adminService.updateVerificationStatus(id, status);
    setProviders((prev) => prev.map((p) => (p.id === id ? updated : p)));
    toast.success('Verification updated', `${updated.name} marked as ${status}.`);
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
        <h1 className="text-2xl font-display font-black text-ink">Provider Verification Queue</h1>
        <p className="text-sm text-ink-secondary">Approve or reject provider compliance documents (logged in Audit Log).</p>
      </div>

      <div className="space-y-3">
        {providers.map((p) => (
          <Card key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-display font-bold text-ink">{p.name}</h2>
                <Badge variant={p.verificationStatus === 'Verified' ? 'success' : p.verificationStatus === 'Rejected' ? 'danger' : 'warning'}>
                  {p.verificationStatus}
                </Badge>
              </div>
              <p className="text-xs text-ink-secondary">{p.providerType} · {p.city}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button
                size="xs"
                variant="primary"
                disabled={p.verificationStatus === 'Verified'}
                onClick={() => handleUpdate(p.id, 'Verified')}
                leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
              >
                Approve
              </Button>
              <Button
                size="xs"
                variant="outline"
                disabled={p.verificationStatus === 'Rejected'}
                onClick={() => handleUpdate(p.id, 'Rejected')}
                leftIcon={<XCircle className="w-3.5 h-3.5" />}
              >
                Reject
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
