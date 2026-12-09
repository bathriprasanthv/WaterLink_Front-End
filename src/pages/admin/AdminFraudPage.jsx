import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { adminService } from '../../services/adminService';
import { Badge, Button, Card, Spinner } from '../../components/ui';

export default function AdminFraudPage() {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getFraudAlerts()
      .then(setAlerts)
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (id, status) => {
    const next = await adminService.updateFraudAlert(id, status);
    setAlerts(next);
    toast.success('Alert updated', `${id} marked as ${status}.`);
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
        <h1 className="text-2xl font-display font-black text-ink">Fraud &amp; Risk Alerts</h1>
        <p className="text-sm text-ink-secondary">Automated anomaly detection for off-platform payments, duplicate accounts, and fake reviews.</p>
      </div>

      <div className="space-y-3">
        {alerts.map((a) => (
          <Card key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-ink-muted">{a.id}</span>
                  <Badge variant={a.severity === 'High' ? 'danger' : 'warning'}>{a.severity}</Badge>
                  <Badge variant={a.status === 'Resolved' ? 'success' : 'neutral'}>{a.status}</Badge>
                </div>
                <h2 className="text-sm font-bold text-ink">{a.entity}</h2>
                <p className="text-xs text-ink-secondary mt-0.5">{a.signal}</p>
                <p className="text-xs text-ink-muted mt-0.5">Detected: {a.detectedAt}</p>
              </div>
            </div>
            {a.status !== 'Resolved' && (
              <Button size="xs" variant="outline" onClick={() => handleUpdate(a.id, 'Resolved')}>
                Mark Resolved
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
