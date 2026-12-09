import { SERVICE_CATEGORIES } from '../data/categories';
import { MOCK_PROVIDERS } from '../data/providers';
import {
  ADVERTISING_RATES,
  CUSTOMER_PLANS,
  ILLUSTRATIVE_REVENUE_SCENARIO,
  LEAD_PRICING,
  PROVIDER_PLANS,
} from '../data/plans';
import { FAQ_CATEGORIES } from '../data/faqs';
import { COMMISSION_SCHEDULE } from '../utils/constants';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const PROVIDERS_KEY = 'providers_catalog';
const COMMISSIONS_KEY = 'commission_schedule';

export const marketplaceService = {
  // TODO(backend): Replace with GET /api/categories
  getCategories() {
    return simulateRequest(() => SERVICE_CATEGORIES, 140);
  },

  // TODO(backend): Replace with GET /api/categories/:slug
  getCategoryBySlug(slug) {
    return simulateRequest(() => {
      const cat = SERVICE_CATEGORIES.find((c) => c.slug === slug || c.id === slug);
      if (!cat) throw new Error('Service category not found.');
      return cat;
    }, 150);
  },

  // TODO(backend): Replace with GET /api/providers?q=&category=&city=&minRating=&verifiedOnly=&availableOnly=&maxPrice=&sort=
  getProviders(filters = {}) {
    return simulateRequest(() => {
      const all = loadStore(PROVIDERS_KEY, MOCK_PROVIDERS);
      const {
        query = '',
        category = '',
        city = '',
        minRating = 0,
        verifiedOnly = false,
        availableOnly = false,
        maxPrice = '',
        waterPotability = '',
        providerType = '',
        sort = 'recommended',
      } = filters;

      const q = query.trim().toLowerCase();

      let filtered = all.filter((p) => {
        if (q) {
          const haystack = `${p.name} ${p.providerType} ${p.description} ${p.city} ${p.serviceAreas.join(' ')}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        if (category && !p.categoryIds.includes(category)) return false;
        if (city && p.city !== city && !p.serviceAreas.includes(city)) return false;
        if (minRating && p.rating < Number(minRating)) return false;
        if (verifiedOnly && p.verificationStatus !== 'Verified') return false;
        if (availableOnly && !p.availableNow) return false;
        if (maxPrice && p.startingPrice > Number(maxPrice)) return false;
        if (waterPotability && !(p.waterTypesSupported || []).includes(waterPotability)) return false;
        if (providerType && p.providerType !== providerType) return false;
        return true;
      });

      if (sort === 'rating') {
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
      } else if (sort === 'price_asc') {
        filtered = [...filtered].sort((a, b) => a.startingPrice - b.startingPrice);
      } else if (sort === 'experience') {
        filtered = [...filtered].sort((a, b) => b.experienceYears - a.experienceYears);
      } else {
        // Sponsored providers first (clearly labelled Sponsored), then Verified + rating
        filtered = [...filtered].sort((a, b) => {
          if (a.isSponsored !== b.isSponsored) return a.isSponsored ? -1 : 1;
          if ((a.verificationStatus === 'Verified') !== (b.verificationStatus === 'Verified')) {
            return a.verificationStatus === 'Verified' ? -1 : 1;
          }
          return b.rating - a.rating;
        });
      }

      return filtered;
    }, 220);
  },

  // TODO(backend): Replace with GET /api/providers/:id
  getProviderById(id) {
    return simulateRequest(() => {
      const all = loadStore(PROVIDERS_KEY, MOCK_PROVIDERS);
      const found = all.find((p) => p.id === id);
      if (!found) throw new Error('Provider profile not found.');
      return found;
    }, 180);
  },

  // TODO(backend): Replace with PATCH /api/providers/:id
  updateProviderProfile(providerId, updates) {
    return simulateRequest(() => {
      const all = loadStore(PROVIDERS_KEY, MOCK_PROVIDERS);
      const next = all.map((p) => (p.id === providerId ? { ...p, ...updates } : p));
      saveStore(PROVIDERS_KEY, next);
      return next.find((p) => p.id === providerId);
    }, 240);
  },

  // TODO(backend): Replace with GET /api/plans
  getPlansAndPricing() {
    return simulateRequest(() => {
      const commissions = loadStore(COMMISSIONS_KEY, COMMISSION_SCHEDULE);
      return {
        providerPlans: PROVIDER_PLANS,
        customerPlans: CUSTOMER_PLANS,
        advertisingRates: ADVERTISING_RATES,
        leadPricing: LEAD_PRICING,
        commissionSchedule: commissions,
        revenueScenario: ILLUSTRATIVE_REVENUE_SCENARIO,
      };
    }, 150);
  },

  // TODO(backend): Replace with GET /api/faqs
  getFaqs() {
    return simulateRequest(() => FAQ_CATEGORIES, 120);
  },

  // TODO(backend): Replace with POST /api/support/contact
  submitContactInquiry(payload) {
    return simulateRequest(() => {
      return {
        ticketId: `SUP-${Math.floor(1000 + Math.random() * 9000)}`,
        submittedAt: new Date().toISOString(),
        ...payload,
      };
    }, 260);
  },
};
