import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { adminService } from '../../services/adminService';
import { formatINR } from '../../utils/formatters';
import { Badge, Button, Card, Spinner } from '../../components/ui';

export default function AdminAdsPage() {
  const { toast } = useToast();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getAds()
      .then(setAds)
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id) => {
    const next = await adminService.toggleAdStatus(id);
    setAds(next);
    toast.info('Campaign status updated');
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
        <h1 className="text-2xl font-display font-black text-ink">Sponsored Ads Manager</h1>
        <p className="text-sm text-ink-secondary">Manage featured provider placements (always badged &ldquo;Sponsored&rdquo;).</p>
      </div>

      <div className="space-y-3">
        {ads.map((ad) => (
          <Card key={ad.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-ink-muted">{ad.id}</span>
                <Badge variant={ad.status === 'Active' ? 'success' : 'warning'}>{ad.status}</Badge>
              </div>
              <h2 className="text-base font-display font-bold text-ink">{ad.providerName}</h2>
              <p className="text-xs text-ink-secondary mt-0.5">
                {ad.placement} · Budget: {formatINR(ad.monthlyBudget)}/mo · {ad.impressions} impressions · {ad.clicks} clicks
              </p>
            </div>
            <Button
              size="xs"
              variant="outline"
              onClick={() => handleToggle(ad.id)}
              leftIcon={ad.status === 'Active' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            >
              {ad.status === 'Active' ? 'Pause' : 'Activate'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
