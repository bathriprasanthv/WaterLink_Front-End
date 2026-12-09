import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { TAMIL_NADU_CITIES } from '../../utils/constants';
import { useDebounce } from '../../hooks/useDebounce';
import {
  Breadcrumbs,
  Button,
  Card,
  CardSkeleton,
  Checkbox,
  Drawer,
  EmptyState,
  ErrorState,
  Pagination,
  SearchBar,
  Select,
} from '../../components/ui';
import { ProviderCard } from '../../components/marketplace/ProviderCard';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

const ITEMS_PER_PAGE = 6;

export default function ProvidersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [waterPotability, setWaterPotability] = useState(searchParams.get('potable') || '');
  const [minRating, setMinRating] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState('recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query, 250);

  useEffect(() => {
    marketplaceService.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    marketplaceService
      .getProviders({
        query: debouncedQuery,
        category,
        city,
        minRating,
        verifiedOnly,
        availableOnly,
        waterPotability,
        sort,
      })
      .then((data) => {
        setProviders(data);
        setCurrentPage(1); // reset to page 1 on filter change
      })
      .catch((err) => setError(err.message || 'Failed to load providers.'))
      .finally(() => setLoading(false));
  }, [debouncedQuery, category, city, minRating, verifiedOnly, availableOnly, waterPotability, sort]);

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setCity('');
    setWaterPotability('');
    setMinRating('');
    setVerifiedOnly(false);
    setAvailableOnly(false);
    setSort('recommended');
    setSearchParams({});
    setCurrentPage(1);
  };

  const hasActiveFilters = Boolean(
    query || category || city || waterPotability || minRating || verifiedOnly || availableOnly
  );

  // Pagination calculation
  const totalPages = Math.ceil(providers.length / ITEMS_PER_PAGE);
  const paginatedProviders = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return providers.slice(start, start + ITEMS_PER_PAGE);
  }, [providers, currentPage]);

  const FilterSidebar = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2 text-sm font-bold text-ink">
          <SlidersHorizontal className="w-4 h-4 text-aqua-500" />
          Filter Providers
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="xs" onClick={clearFilters} leftIcon={<X className="w-3.5 h-3.5" />}>
            Reset
          </Button>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-secondary mb-1.5 uppercase tracking-wide">
          Search
        </label>
        <SearchBar
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          placeholder="Provider, keyword, area..."
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-secondary mb-1.5 uppercase tracking-wide">
          Service Category
        </label>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={[
            { value: '', label: 'All 11 Categories' },
            ...categories.map((c) => ({ value: c.id, label: c.shortName || c.name })),
          ]}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-secondary mb-1.5 uppercase tracking-wide">
          City / Region
        </label>
        <Select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          options={[
            { value: '', label: 'All Tamil Nadu Cities' },
            ...TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name })),
          ]}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-secondary mb-1.5 uppercase tracking-wide">
          Water Type
        </label>
        <Select
          value={waterPotability}
          onChange={(e) => setWaterPotability(e.target.value)}
          options={[
            { value: '', label: 'Any Water Type' },
            { value: 'potable', label: 'Potable (Drinking) Only' },
            { value: 'non-potable', label: 'Non-Potable Utility Only' },
          ]}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-secondary mb-1.5 uppercase tracking-wide">
          Minimum Rating
        </label>
        <Select
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          options={[
            { value: '', label: 'Any Rating' },
            { value: '4.5', label: '4.5★ & above' },
            { value: '4.0', label: '4.0★ & above' },
          ]}
        />
      </div>

      <div className="pt-3 border-t border-surface-border space-y-2.5">
        <Checkbox
          label="Verified Providers Only"
          checked={verifiedOnly}
          onChange={(e) => setVerifiedOnly(e.target.checked)}
        />
        <Checkbox
          label="Available Now"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Providers' }]} className="text-navy-300 mb-3" />
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">Find Verified Water Providers</h1>
          <p className="text-navy-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Browse tanker operators, borewell drilling rigs, plumbers, RO technicians, water testing labs, and STP/ETP specialists across Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <ComplianceBanner variant="info" title="Sponsored vs Verified Disclosure">
          Sponsored listings appear first with a clear &ldquo;Sponsored&rdquo; tag. Verification badges are earned strictly through document review and can never be purchased.
        </ComplianceBanner>

        {/* Mobile filter button */}
        <div className="lg:hidden flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileFiltersOpen(true)}
            leftIcon={<Filter className="w-4 h-4" />}
          >
            Filters {hasActiveFilters && '(Active)'}
          </Button>

          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-48 text-xs"
            options={[
              { value: 'recommended', label: 'Sort: Recommended' },
              { value: 'rating', label: 'Sort: Highest Rated' },
              { value: 'price_asc', label: 'Sort: Lowest Price' },
              { value: 'experience', label: 'Sort: Most Experienced' },
            ]}
          />
        </div>

        {/* Desktop 2-column layout: 280px sidebar + 3-col results */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Left Sidebar on desktop */}
          <Card className="hidden lg:block lg:col-span-1 p-5 sticky top-24">
            <FilterSidebar />
          </Card>

          {/* Right Results column */}
          <div className="lg:col-span-3 space-y-6">
            {/* Top controls bar on desktop */}
            <div className="hidden lg:flex items-center justify-between pb-3 border-b border-surface-border">
              <p className="text-sm text-ink-secondary">
                Showing <strong className="text-ink">{providers.length}</strong> verified provider{providers.length === 1 ? '' : 's'}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-muted">Sort by:</span>
                <Select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-48 text-xs"
                  options={[
                    { value: 'recommended', label: 'Recommended (Sponsored 1st)' },
                    { value: 'rating', label: 'Highest Rated' },
                    { value: 'price_asc', label: 'Lowest Starting Price' },
                    { value: 'experience', label: 'Most Experienced' },
                  ]}
                />
              </div>
            </div>

            {/* Results Grid */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
              </div>
            )}

            {error && (
              <ErrorState
                title="Could not load providers"
                message={error}
                action={{ label: 'Retry', onClick: clearFilters }}
              />
            )}

            {!loading && !error && providers.length === 0 && (
              <EmptyState
                title="No providers match your filters"
                message="Try adjusting your filters, searching for a different service, or clearing your criteria."
                action={{ label: 'Reset All Filters', onClick: clearFilters }}
              />
            )}

            {!loading && !error && paginatedProviders.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProviders.map((p) => (
                    <ProviderCard key={p.id} provider={p} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="pt-6 border-t border-surface-border flex justify-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer for Filters */}
      <Drawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Providers"
      >
        <div className="p-4">
          <FilterSidebar />
          <Button
            variant="primary"
            fullWidth
            className="mt-6"
            onClick={() => setMobileFiltersOpen(false)}
          >
            Show {providers.length} Providers
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
