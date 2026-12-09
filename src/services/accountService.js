import {
  INITIAL_ADDRESSES,
  INITIAL_BOOKINGS,
  INITIAL_DISPUTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REVIEWS,
} from '../data/mockTransactions';
import { calculateCommission } from '../utils/commissionCalculator';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const ADDRESSES_KEY = 'saved_addresses';
const REVIEWS_KEY = 'provider_reviews';
const DISPUTES_KEY = 'disputes_list';
const NOTIFS_KEY = 'notifications_list';
const BOOKINGS_KEY = 'service_bookings';

export const accountService = {
  // TODO(backend): Replace with GET /api/addresses?userId=
  getAddresses(userId) {
    return simulateRequest(() => {
      const all = loadStore(ADDRESSES_KEY, INITIAL_ADDRESSES);
      return userId ? all.filter((a) => a.userId === userId) : all;
    }, 150);
  },

  // TODO(backend): Replace with POST /api/addresses
  saveAddress(payload) {
    return simulateRequest(() => {
      const all = loadStore(ADDRESSES_KEY, INITIAL_ADDRESSES);
      const nextItem = payload.id
        ? payload
        : { ...payload, id: `addr-${Date.now()}` };
      const updated = payload.id
        ? all.map((a) => (a.id === payload.id ? nextItem : a))
        : [nextItem, ...all];
      saveStore(ADDRESSES_KEY, updated);
      return nextItem;
    }, 200);
  },

  // TODO(backend): Replace with DELETE /api/addresses/:id
  deleteAddress(id) {
    return simulateRequest(() => {
      const all = loadStore(ADDRESSES_KEY, INITIAL_ADDRESSES);
      saveStore(
        ADDRESSES_KEY,
        all.filter((a) => a.id !== id)
      );
      return true;
    }, 150);
  },

  // TODO(backend): Replace with GET /api/payments/invoices
  getInvoicesAndPayments({ customerId, providerId } = {}) {
    return simulateRequest(() => {
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      return bookings
        .filter((b) => {
          if (customerId && b.customerId !== customerId) return false;
          if (providerId && b.providerId !== providerId) return false;
          return true;
        })
        .map((b) => {
          const calc = calculateCommission(b.amount, b.commissionRate);
          return {
            invoiceId: `INV-${b.id.replace('BK-', '')}`,
            bookingId: b.id,
            date: b.scheduledDate,
            serviceTitle: b.serviceTitle,
            customerName: b.customerName,
            providerName: b.providerName,
            paymentMethod: b.paymentMethod,
            paymentStatus: b.paymentStatus,
            ...calc,
          };
        });
    }, 200);
  },

  // TODO(backend): Replace with GET /api/reviews?providerId=
  getReviews({ providerId } = {}) {
    return simulateRequest(() => {
      const all = loadStore(REVIEWS_KEY, INITIAL_REVIEWS);
      return providerId ? all.filter((r) => r.providerId === providerId) : all;
    }, 160);
  },

  // TODO(backend): Replace with POST /api/reviews (server must enforce Completed/Closed booking)
  submitReview({ bookingId, providerId, customerName, city, rating, comment }) {
    return simulateRequest(() => {
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      const booking = bookings.find((b) => b.id === bookingId);
      if (!booking) throw new Error('Booking not found.');
      if (!['Service completed', 'Customer confirmation pending', 'Closed'].includes(booking.status)) {
        throw new Error('Trust Policy: Reviews are only allowed after a service booking is completed.');
      }
      if (booking.reviewed) {
        throw new Error('You have already submitted a review for this booking.');
      }

      const reviews = loadStore(REVIEWS_KEY, INITIAL_REVIEWS);
      const newRev = {
        id: `REV-${Date.now()}`,
        bookingId,
        providerId,
        customerName,
        city,
        rating: Number(rating),
        comment,
        createdAt: new Date().toISOString().slice(0, 10),
        verifiedTransaction: true,
      };
      saveStore(REVIEWS_KEY, [newRev, ...reviews]);
      saveStore(
        BOOKINGS_KEY,
        bookings.map((b) => (b.id === bookingId ? { ...b, reviewed: true } : b))
      );
      return newRev;
    }, 240);
  },

  // TODO(backend): Replace with GET /api/disputes
  getDisputes() {
    return simulateRequest(() => loadStore(DISPUTES_KEY, INITIAL_DISPUTES), 180);
  },

  // TODO(backend): Replace with POST /api/disputes
  createDispute(payload) {
    return simulateRequest(() => {
      const all = loadStore(DISPUTES_KEY, INITIAL_DISPUTES);
      const item = {
        id: `DSP-${Math.floor(410 + Math.random() * 500)}`,
        status: 'Open — Under Mediation',
        createdAt: new Date().toISOString().slice(0, 10),
        ...payload,
      };
      saveStore(DISPUTES_KEY, [item, ...all]);
      return item;
    }, 240);
  },

  // TODO(backend): Replace with GET /api/notifications?role=
  getNotifications(role) {
    return simulateRequest(() => {
      const all = loadStore(NOTIFS_KEY, INITIAL_NOTIFICATIONS);
      return role ? all.filter((n) => n.role === role || n.role === 'all') : all;
    }, 120);
  },

  // TODO(backend): Replace with PATCH /api/notifications/:id/read
  markNotificationRead(id) {
    return simulateRequest(() => {
      const all = loadStore(NOTIFS_KEY, INITIAL_NOTIFICATIONS);
      const next = all.map((n) => (n.id === id ? { ...n, read: true } : n));
      saveStore(NOTIFS_KEY, next);
      return next;
    }, 80);
  },

  // TODO(backend): Replace with POST /api/notifications/mark-all-read
  markAllNotificationsRead(role) {
    return simulateRequest(() => {
      const all = loadStore(NOTIFS_KEY, INITIAL_NOTIFICATIONS);
      const next = all.map((n) => (!role || n.role === role ? { ...n, read: true } : n));
      saveStore(NOTIFS_KEY, next);
      return next;
    }, 100);
  },

  // TODO(backend): Replace with GET /api/business/analytics
  getBusinessAnalytics() {
    return simulateRequest(() => ({
      monthlySpend: [
        { month: 'Jun', tankers: 68000, maintenance: 18500, testing: 4800 },
        { month: 'Jul', tankers: 74000, maintenance: 22000, testing: 4800 },
        { month: 'Aug', tankers: 81000, maintenance: 18500, testing: 9600 },
        { month: 'Sep', tankers: 76500, maintenance: 24500, testing: 4800 },
        { month: 'Oct', tankers: 84000, maintenance: 19000, testing: 4800 },
        { month: 'Nov', tankers: 87000, maintenance: 21500, testing: 4800 },
      ],
      supplierScorecard: [
        { providerName: 'Cauvery Pure Tankers & Logistics', category: 'Water Supply', jobs: 48, onTimeRate: 98, avgRating: 4.9, totalSpend: 139200 },
        { providerName: 'GreenFlow STP & ETP Engineering', category: 'STP / ETP', jobs: 6, onTimeRate: 100, avgRating: 4.9, totalSpend: 111000 },
        { providerName: 'Kovai HydroLab & Testing Centre', category: 'Water Testing', jobs: 5, onTimeRate: 100, avgRating: 4.9, totalSpend: 24000 },
        { providerName: 'AquaClean Tank Hygiene Systems', category: 'Tank Cleaning', jobs: 4, onTimeRate: 95, avgRating: 4.6, totalSpend: 38000 },
      ],
    }), 220);
  },

  // TODO(backend): Replace with GET /api/provider/analytics
  getProviderAnalytics() {
    return simulateRequest(() => ({
      monthlyRevenue: [
        { month: 'Jun', gross: 62000, net: 58280 },
        { month: 'Jul', gross: 74500, net: 70030 },
        { month: 'Aug', gross: 89000, net: 83660 },
        { month: 'Sep', gross: 81500, net: 76610 },
        { month: 'Oct', gross: 96000, net: 90240 },
        { month: 'Nov', gross: 108400, net: 101896 },
      ],
      conversionFunnel: [
        { stage: 'Enquiries Received', count: 48 },
        { stage: 'Quotes Submitted', count: 39 },
        { stage: 'Bookings Confirmed', count: 27 },
        { stage: 'Jobs Closed', count: 24 },
      ],
    }), 200);
  },
};
