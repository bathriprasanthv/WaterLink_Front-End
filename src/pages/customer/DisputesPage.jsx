import { useEffect, useState } from 'react';
import { AlertTriangle, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { accountService } from '../../services/accountService';
import { Badge, Button, Card, Input, Modal, Spinner, Textarea } from '../../components/ui';

export default function DisputesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ bookingId: '', reason: '', description: '' });

  useEffect(() => {
    accountService
      .getDisputes()
      .then(setDisputes)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const created = await accountService.createDispute({
      ...form,
      customerName: user?.name,
    });
    setDisputes((prev) => [created, ...prev]);
    setModalOpen(false);
    setForm({ bookingId: '', reason: '', description: '' });
    toast.success('Dispute filed', `Case ${created.id} opened for mediation.`);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-black text-ink">Complaints &amp; Disputes</h1>
          <p className="text-sm text-ink-secondary">Raise quality, billing, or delay disputes for platform mediation.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} leftIcon={<Plus className="w-4 h-4" />}>
          Raise Dispute
        </Button>
      </div>

      <div className="space-y-3">
        {disputes.map((d) => (
          <Card key={d.id}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-mono text-ink-muted">{d.id} · Booking {d.bookingId}</span>
              </div>
              <Badge variant={d.status.startsWith('Resolved') ? 'success' : 'warning'}>{d.status}</Badge>
            </div>
            <h2 className="text-sm font-bold text-ink">{d.reason}</h2>
            <p className="text-xs text-ink-secondary mt-1">{d.description}</p>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="File a Complaint or Dispute">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Booking ID"
            required
            value={form.bookingId}
            onChange={(e) => setForm({ ...form, bookingId: e.target.value })}
            placeholder="e.g. BK-5021"
          />
          <Input
            label="Issue Summary"
            required
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            placeholder="e.g. Quantity shortage or delayed tanker"
          />
          <Textarea
            label="Details"
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Dispute</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
