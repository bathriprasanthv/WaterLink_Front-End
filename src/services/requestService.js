import { INITIAL_QUOTES, INITIAL_REQUESTS } from '../data/mockTransactions';
import { COMMISSION_SCHEDULE } from '../utils/constants';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const REQUESTS_KEY = 'service_requests';
const QUOTES_KEY = 'service_quotes';

export const requestService = {
  // TODO(backend): Replace with GET /api/requests?customerId=&category=&status=
  getRequests({ customerId, categoryId, status } = {}) {
    return simulateRequest(() => {
      const all = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      return all.filter((req) => {
        if (customerId && req.customerId !== customerId) return false;
        if (categoryId && req.categoryId !== categoryId) return false;
        if (status && req.status !== status) return false;
        return true;
      });
    }, 200);
  },

  // TODO(backend): Replace with GET /api/requests/:id
  getRequestById(requestId) {
    return simulateRequest(() => {
      const all = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      const found = all.find((r) => r.id === requestId);
      if (!found) throw new Error('Service request not found.');
      const quotes = loadStore(QUOTES_KEY, INITIAL_QUOTES).filter((q) => q.requestId === requestId);
      return { request: found, quotes };
    }, 200);
  },

  // TODO(backend): Replace with POST /api/requests
  createRequest(payload) {
    return simulateRequest(() => {
      const all = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      const newReq = {
        id: `REQ-${Math.floor(1050 + Math.random() * 8900)}`,
        status: 'Open for Quotes',
        createdAt: new Date().toISOString(),
        ...payload,
      };
      saveStore(REQUESTS_KEY, [newReq, ...all]);
      return newReq;
    }, 280);
  },

  // TODO(backend): Replace with GET /api/quotes?requestId=
  getQuotesForRequest(requestId) {
    return simulateRequest(() => {
      const quotes = loadStore(QUOTES_KEY, INITIAL_QUOTES);
      return quotes.filter((q) => q.requestId === requestId);
    }, 180);
  },

  // TODO(backend): Replace with GET /api/provider/enquiries
  getEnquiriesForProvider({ providerId, categoryIds = [] } = {}) {
    return simulateRequest(() => {
      const requests = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      const quotes = loadStore(QUOTES_KEY, INITIAL_QUOTES);
      return requests
        .filter((r) => categoryIds.length === 0 || categoryIds.includes(r.categoryId))
        .map((r) => {
          const existingQuote = quotes.find(
            (q) => q.requestId === r.id && (!providerId || q.providerId === providerId)
          );
          return { ...r, myQuote: existingQuote || null };
        });
    }, 210);
  },

  // TODO(backend): Replace with POST /api/quotes
  submitQuote(payload) {
    return simulateRequest(() => {
      const quotes = loadStore(QUOTES_KEY, INITIAL_QUOTES);
      const requests = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      const targetReq = requests.find((r) => r.id === payload.requestId);
      const schedule = COMMISSION_SCHEDULE.find((c) => c.id === targetReq?.categoryId);

      const newQuote = {
        id: `QT-${Math.floor(300 + Math.random() * 900)}`,
        commissionRate: schedule?.defaultRate ?? 6,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
        ...payload,
      };

      saveStore(QUOTES_KEY, [newQuote, ...quotes]);
      if (targetReq) {
        const updatedRequests = requests.map((r) =>
          r.id === targetReq.id ? { ...r, status: 'Quotes Received' } : r
        );
        saveStore(REQUESTS_KEY, updatedRequests);
      }
      return newQuote;
    }, 260);
  },
};
