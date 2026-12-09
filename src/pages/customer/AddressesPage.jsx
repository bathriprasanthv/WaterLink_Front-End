import { useEffect, useState } from 'react';
import { MapPin, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { accountService } from '../../services/accountService';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { Badge, Button, Card, Input, Modal, Select, Spinner, Textarea } from '../../components/ui';

export default function AddressesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ label: 'Home', city: 'Namakkal', pincode: '637001', addressLine: '' });

  useEffect(() => {
    accountService
      .getAddresses(user?.id)
      .then(setAddresses)
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await accountService.saveAddress({ ...form, userId: user?.id });
    setAddresses((prev) => [saved, ...prev]);
    setModalOpen(false);
    setForm({ label: 'Home', city: 'Namakkal', pincode: '637001', addressLine: '' });
    toast.success('Address saved', 'Delivery location added.');
  };

  const handleDelete = async (id) => {
    await accountService.deleteAddress(id);
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.info('Address removed');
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
          <h1 className="text-2xl font-display font-black text-ink">Saved Addresses</h1>
          <p className="text-sm text-ink-secondary">Manage delivery locations for tankers, plumbing, and RO services.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} leftIcon={<Plus className="w-4 h-4" />}>
          Add Address
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <Card key={addr.id} className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-sm font-bold text-ink">{addr.label}</h2>
                  <Badge variant="neutral">{addr.city}</Badge>
                </div>
                <p className="text-xs text-ink-secondary">{addr.addressLine}</p>
                <p className="text-xs text-ink-muted mt-1">Pincode: {addr.pincode}</p>
              </div>
            </div>
            <Button size="xs" variant="ghost" onClick={() => handleDelete(addr.id)} aria-label="Delete address">
              <Trash2 className="w-4 h-4 text-red-500" />
            </Button>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Delivery Address">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Label (e.g. Home, Apartment, Factory)"
            required
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
            />
            <Input
              label="Pincode"
              required
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            />
          </div>
          <Textarea
            label="Full Address"
            required
            rows={3}
            value={form.addressLine}
            onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Address</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
