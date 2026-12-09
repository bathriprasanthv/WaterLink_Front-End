import { useEffect, useState } from 'react';
import { marketplaceService } from '../../services/marketplaceService';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminSubscriptionsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    marketplaceService
      .getPlansAndPricing()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Subscriptions &amp; Plans</h1>
        <p className="text-sm text-ink-secondary">Provider and Customer/Business subscription tiers active on WaterLink.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Provider Tiers</h2>
          <div className="space-y-3">
            {data.providerPlans.map((p) => (
              <div key={p.id} className="p-3 rounded-card border border-surface-border flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-ink">{p.name}</p>
                  <p className="text-xs text-ink-secondary">{p.features.length} features</p>
                </div>
                <Badge variant="aqua">{p.priceLabel}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Customer &amp; Business Tiers</h2>
          <div className="space-y-3">
            {data.customerPlans.map((p) => (
              <div key={p.id} className="p-3 rounded-card border border-surface-border flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-ink">{p.name}</p>
                  <p className="text-xs text-ink-secondary">{p.features.length} features</p>
                </div>
                <Badge variant="info">{p.priceLabel}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
