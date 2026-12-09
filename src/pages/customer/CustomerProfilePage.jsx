import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { Avatar, Badge, Button, Card, Input, Select } from '../../components/ui';

export default function CustomerProfilePage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || 'Namakkal',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUser(form);
      toast.success('Profile updated', 'Your account details have been saved.');
    } catch (err) {
      toast.error('Update failed', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Account Profile</h1>
        <p className="text-sm text-ink-secondary">Manage your contact details and default service city.</p>
      </div>

      <Card>
        <div className="flex items-center gap-4 pb-5 mb-5 border-b border-surface-border">
          <Avatar name={user?.name} size="lg" />
          <div>
            <h2 className="text-lg font-display font-bold text-ink">{user?.name}</h2>
            <p className="text-xs text-ink-secondary">{user?.email}</p>
            <div className="flex gap-2 mt-1.5">
              <Badge variant="aqua" className="capitalize">{user?.role}</Badge>
              {user?.plan && <Badge variant="neutral">{user.plan}</Badge>}
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Select
              label="Default City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
            />
          </div>
          <Button type="submit" loading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
