import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { marketplaceService } from '../../services/marketplaceService';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { Button, Card, Input, Select, Spinner, Textarea } from '../../components/ui';

export default function ProviderProfileEditPage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    city: user?.city || 'Namakkal',
    description: '',
    responseTime: 'Under 30 mins',
    startingPrice: '900',
  });

  useEffect(() => {
    if (!user?.providerId) {
      setLoading(false);
      return;
    }
    marketplaceService
      .getProviderById(user.providerId)
      .then((prov) => {
        setForm({
          name: prov.name || user.name,
          city: prov.city || user.city,
          description: prov.description || '',
          responseTime: prov.responseTime || 'Under 30 mins',
          startingPrice: String(prov.startingPrice || 900),
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.providerId, user?.name, user?.city]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUser({ name: form.name, city: form.city });
      if (user?.providerId) {
        await marketplaceService.updateProviderProfile(user.providerId, {
          name: form.name,
          city: form.city,
          description: form.description,
          responseTime: form.responseTime,
          startingPrice: Number(form.startingPrice),
        });
      }
      toast.success('Business profile saved');
    } catch (err) {
      toast.error('Save failed', err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Business Profile &amp; Portfolio</h1>
        <p className="text-sm text-ink-secondary">Keep your public listing accurate for customers.</p>
      </div>

      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Business Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Primary City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
            />
            <Input
              label="Typical Response Time"
              value={form.responseTime}
              onChange={(e) => setForm({ ...form, responseTime: e.target.value })}
            />
            <Input
              label="Starting Price (INR)"
              type="number"
              value={form.startingPrice}
              onChange={(e) => setForm({ ...form, startingPrice: e.target.value })}
            />
          </div>
          <Textarea
            label="Business Description & Capabilities"
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Button type="submit" loading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Profile
          </Button>
        </form>
      </Card>
    </div>
  );
}
