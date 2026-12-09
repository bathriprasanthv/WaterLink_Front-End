import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getCategories()
      .then(setCategories)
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
        <h1 className="text-2xl font-display font-black text-ink">Service Categories ({categories.length})</h1>
        <p className="text-sm text-ink-secondary">Active marketplace categories and default commission bands.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Card key={c.id}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-sm font-display font-bold text-ink">{c.name}</h2>
              <Badge variant="aqua">{c.commissionRange}</Badge>
            </div>
            <p className="text-xs text-ink-secondary mb-3">{c.tagline}</p>
            <p className="text-xs text-ink-muted">
              {(c.services || []).length} sub-services · Starting {formatINR(c.startingPrice)}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
