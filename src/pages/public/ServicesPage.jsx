import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { Breadcrumbs, Button, CardSkeleton, ErrorState } from '../../components/ui';
import { ServiceCard, ServiceCardCTA } from '../../components/marketplace/ServiceCard';

export default function ServicesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    marketplaceService
      .getCategories()
      .then(setCategories)
      .catch((err) => setError(err.message || 'Failed to load categories.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-surface dark:bg-surface">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} className="text-navy-300 mb-4" />
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-3">Water Services — All Categories</h1>
          <p className="text-navy-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            11 categories covering every water need across Tamil Nadu. Potable and non-potable
            water are clearly distinguished on every listing.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {error && (
          <ErrorState
            title="Failed to load categories"
            message={error}
            action={{ label: 'Retry', onClick: () => window.location.reload() }}
          />
        )}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <ServiceCard key={cat.id} category={cat} variant="compact" />
            ))}
            <ServiceCardCTA />
          </div>
        )}
      </div>
    </div>
  );
}
