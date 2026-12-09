import { useEffect, useState } from 'react';
import { CalendarClock, Pause, Play, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { bookingService } from '../../services/bookingService';
import { formatINR } from '../../utils/formatters';
import { Badge, Button, Card, Input, Modal, Select, Spinner } from '../../components/ui';

export default function RecurringPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    serviceTitle: '12,000L Drinking Water Tanker',
    providerName: 'Cauvery Pure Tankers & Logistics',
    frequency: 'Weekly (Every Monday)',
    amount: '2900',
  });

  useEffect(() => {
    bookingService
      .getRecurringSchedules(user?.id)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleToggle = async (id) => {
    const updated = await bookingService.toggleRecurringStatus(id);
    setItems((prev) => prev.map((r) => (r.id === id ? updated : r)));
    toast.info('Schedule updated', `Recurring schedule ${id} is now ${updated.status}.`);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const created = await bookingService.createRecurringSchedule({
      customerId: user?.id,
      serviceTitle: form.serviceTitle,
      providerName: form.providerName,
      frequency: form.frequency,
      amount: Number(form.amount),
      nextRunDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    });
    setItems((prev) => [created, ...prev]);
    setModalOpen(false);
    toast.success('Recurring schedule created', `${created.id} is now Active.`);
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
          <h1 className="text-2xl font-display font-black text-ink">Recurring Services</h1>
          <p className="text-sm text-ink-secondary">Automate scheduled water tanker deliveries, RO AMCs, and lab checks.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} leftIcon={<Plus className="w-4 h-4" />}>
          New Schedule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono text-ink-muted">{item.id}</span>
                <Badge variant={item.status === 'Active' ? 'success' : 'warning'}>{item.status}</Badge>
              </div>
              <h2 className="text-base font-display font-bold text-ink">{item.serviceTitle}</h2>
              <p className="text-xs text-ink-secondary mt-1">{item.providerName}</p>
              <div className="flex items-center gap-2 text-xs text-ink-muted mt-2">
                <CalendarClock className="w-3.5 h-3.5 text-aqua-500" />
                <span>{item.frequency} · Next: {item.nextRunDate || 'Scheduled'}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-surface-border">
              <span className="font-bold text-ink">{formatINR(item.amount)} / cycle</span>
              <Button
                size="xs"
                variant="outline"
                onClick={() => handleToggle(item.id)}
                leftIcon={item.status === 'Active' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              >
                {item.status === 'Active' ? 'Pause' : 'Resume'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Recurring Schedule">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Service"
            required
            value={form.serviceTitle}
            onChange={(e) => setForm({ ...form, serviceTitle: e.target.value })}
          />
          <Input
            label="Provider Name"
            required
            value={form.providerName}
            onChange={(e) => setForm({ ...form, providerName: e.target.value })}
          />
          <Select
            label="Frequency"
            value={form.frequency}
            onChange={(e) => setForm({ ...form, frequency: e.target.value })}
            options={[
              { value: 'Daily (Morning)', label: 'Daily (Morning)' },
              { value: 'Weekly (Every Monday)', label: 'Weekly (Every Monday)' },
              { value: 'Monthly (1st of Month)', label: 'Monthly (1st of Month)' },
            ]}
          />
          <Input
            label="Cycle Amount (INR)"
            type="number"
            required
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Schedule</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
