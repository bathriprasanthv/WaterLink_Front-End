import { useEffect, useState } from 'react';
import { Building2, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { accountService } from '../../services/accountService';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { Badge, Button, Card, Input, Modal, Select, Spinner, Textarea } from '../../components/ui';

export default function BusinessLocationsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ label: 'Plant Unit B', city: 'Coimbatore', pincode: '641004', addressLine: '' });

  useEffect(() => {
    accountService
      .getAddresses(user?.id)
      .then(setLocations)
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleAdd = async (e) => {
    e.preventDefault();
    const saved = await accountService.saveAddress({ ...form, userId: user?.id });
    setLocations((prev) => [saved, ...prev]);
    setModalOpen(false);
    setForm({ label: 'Plant Unit B', city: 'Coimbatore', pincode: '641004', addressLine: '' });
    toast.success('Site added', 'Business location saved.');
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
          <h1 className="text-2xl font-display font-black text-ink">Business Locations &amp; Sites</h1>
          <p className="text-sm text-ink-secondary">Centralized delivery addresses for branches, apartments, and plants.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} leftIcon={<Plus className="w-4 h-4" />}>
          Add Site
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {locations.map((loc) => (
          <Card key={loc.id} className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-sm font-bold text-ink">{loc.label}</h2>
                <Badge variant="aqua">{loc.city}</Badge>
              </div>
              <p className="text-xs text-ink-secondary">{loc.addressLine}</p>
              <p className="text-xs text-ink-muted mt-1">Pincode: {loc.pincode}</p>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Business Location">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Site / Branch Name" required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
            />
            <Input label="Pincode" required value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
          </div>
          <Textarea label="Site Address" required rows={3} value={form.addressLine} onChange={(e) => setForm({ ...form, addressLine: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Site</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
