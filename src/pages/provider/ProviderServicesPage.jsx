import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { Button, Card, Checkbox } from '../../components/ui';

export default function ProviderServicesPage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [categoryIds, setCategoryIds] = useState(user?.categoryIds || ['water-supply']);
  const [serviceAreas, setServiceAreas] = useState(user?.serviceAreas || [user?.city || 'Namakkal']);
  const [saving, setSaving] = useState(false);

  const toggleCat = (id) =>
    setCategoryIds((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));

  const toggleArea = (city) =>
    setServiceAreas((prev) => (prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUser({ categoryIds, serviceAreas });
      toast.success('Services & areas updated');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-black text-ink">Services &amp; Coverage Areas</h1>
          <p className="text-sm text-ink-secondary">Choose which water service categories and Tamil Nadu cities you serve.</p>
        </div>
        <Button onClick={handleSave} loading={saving} leftIcon={<Save className="w-4 h-4" />}>
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Service Categories</h2>
          <div className="space-y-2.5">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-2.5 rounded-card border border-surface-border">
                <Checkbox
                  label={`${cat.name} (${cat.commissionRange})`}
                  checked={categoryIds.includes(cat.id)}
                  onChange={() => toggleCat(cat.id)}
                />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Service Cities</h2>
          <div className="space-y-2.5">
            {TAMIL_NADU_CITIES.map((c) => (
              <div key={c.name} className="p-2.5 rounded-card border border-surface-border">
                <Checkbox
                  label={`${c.name} (${c.district} District)`}
                  checked={serviceAreas.includes(c.name)}
                  onChange={() => toggleArea(c.name)}
                />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
