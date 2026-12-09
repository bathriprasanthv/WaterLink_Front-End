import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { Badge, Card, RatingStars, Spinner } from '../../components/ui';

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getAllProvidersForAdmin()
      .then(setProviders)
      .finally(() => setLoading(false));
  }, []);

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
        <h1 className="text-2xl font-display font-black text-ink">Providers Directory ({providers.length})</h1>
        <p className="text-sm text-ink-secondary">All registered service providers and verification states.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">Provider</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">City</th>
                <th className="py-2.5 pr-4">Rating</th>
                <th className="py-2.5">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {providers.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4 font-semibold text-ink">{p.name}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{p.providerType}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{p.city}</td>
                  <td className="py-3 pr-4"><RatingStars rating={p.rating} size="sm" showCount={false} /></td>
                  <td className="py-3">
                    <Badge variant={p.verificationStatus === 'Verified' ? 'success' : 'warning'}>
                      {p.verificationStatus}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
