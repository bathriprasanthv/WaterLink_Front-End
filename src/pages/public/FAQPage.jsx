import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { Breadcrumbs, Spinner } from '../../components/ui';

export default function FAQPage() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openKey, setOpenKey] = useState(null);

  useEffect(() => {
    marketplaceService
      .getFaqs()
      .then(setGroups)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pb-16">
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} className="text-navy-300 mb-4" />
          <h1 className="text-3xl sm:text-4xl font-display font-black mb-2">Frequently Asked Questions</h1>
          <p className="text-navy-200 text-sm sm:text-base max-w-2xl">
            Answers on water potability, provider verification, commissions, bookings, and enterprise accounts.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {groups.map((grp) => {
          const groupTitle = grp.title || grp.category || grp.id;
          return (
            <div key={grp.id || groupTitle}>
              <h2 className="text-xl font-display font-bold text-ink mb-4">{groupTitle}</h2>
              <div className="space-y-3">
                {(grp.items || []).map((item, idx) => {
                  const key = `${grp.id || groupTitle}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="bg-surface-card border border-surface-border rounded-2xl overflow-hidden transition-all duration-fast"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-surface-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-inset"
                      >
                        <span className="text-sm sm:text-base font-semibold text-ink">{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-aqua-500' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-surface-border/50">
                          <p className="text-sm text-ink-secondary leading-relaxed">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
