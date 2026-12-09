import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { adminService } from '../../services/adminService';
import { Button, Card, Input, Spinner } from '../../components/ui';

export default function AdminCommissionsPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getCommissionConfig()
      .then(setRows)
      .finally(() => setLoading(false));
  }, []);

  const handleRateChange = (id, val) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, defaultRate: val } : r)));
  };

  const handleSave = async (row) => {
    const next = await adminService.updateCommissionRate(row.id, row.defaultRate);
    setRows(next);
    toast.success('Commission updated', `${row.category} set to ${row.defaultRate}%.`);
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
        <h1 className="text-2xl font-display font-black text-ink">Commission Configuration</h1>
        <p className="text-sm text-ink-secondary">Adjust default platform commission rates per category (logged in Audit Log).</p>
      </div>

      <Card>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-border last:border-0 last:pb-0">
              <div>
                <p className="text-sm font-bold text-ink">{row.category}</p>
                <p className="text-xs text-ink-muted">Policy band: {row.minRate}% – {row.maxRate}%</p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={row.minRate}
                  max={row.maxRate}
                  value={row.defaultRate}
                  onChange={(e) => handleRateChange(row.id, e.target.value)}
                  className="w-24"
                />
                <span className="text-sm text-ink-secondary">%</span>
                <Button size="xs" onClick={() => handleSave(row)} leftIcon={<Save className="w-3.5 h-3.5" />}>
                  Save
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
