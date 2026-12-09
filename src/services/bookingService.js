import { INITIAL_BOOKINGS, INITIAL_QUOTES, INITIAL_RECURRING, INITIAL_REQUESTS } from '../data/mockTransactions';
import { BOOKING_STATUSES } from '../utils/constants';
import { formatDateTime } from '../utils/formatters';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const BOOKINGS_KEY = 'service_bookings';
const REQUESTS_KEY = 'service_requests';
const QUOTES_KEY = 'service_quotes';
const RECURRING_KEY = 'recurring_bookings';

export const bookingService = {
  // TODO(backend): Replace with GET /api/bookings?customerId=&providerId=&status=
  getBookings({ customerId, providerId, status } = {}) {
    return simulateRequest(() => {
      const all = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      return all.filter((b) => {
        if (customerId && b.customerId !== customerId) return false;
        if (providerId && b.providerId !== providerId) return false;
        if (status && b.status !== status) return false;
        return true;
      });
    }, 210);
  },

  // TODO(backend): Replace with GET /api/bookings/:id
  getBookingById(bookingId) {
    return simulateRequest(() => {
      const all = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      const found = all.find((b) => b.id === bookingId);
      if (!found) throw new Error('Booking record not found.');
      return found;
    }, 180);
  },

  // TODO(backend): Replace with POST /api/bookings (transactional quote acceptance + escrow/payment intent)
  confirmBookingFromQuote({ quoteId, customerId, customerName, paymentMethod = 'UPI (Simulated)' }) {
    return simulateRequest(() => {
      const quotes = loadStore(QUOTES_KEY, INITIAL_QUOTES);
      const requests = loadStore(REQUESTS_KEY, INITIAL_REQUESTS);
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);

      const quote = quotes.find((q) => q.id === quoteId);
      if (!quote) throw new Error('Selected quotation not found.');
      const req = requests.find((r) => r.id === quote.requestId);
      if (!req) throw new Error('Parent service request not found.');

      const nowLabel = formatDateTime(new Date().toISOString());
      const newBooking = {
        id: `BK-${Math.floor(5100 + Math.random() * 4800)}`,
        requestId: req.id,
        customerId: customerId || req.customerId,
        customerName: customerName || req.customerName,
        providerId: quote.providerId,
        providerName: quote.providerName,
        categoryId: req.categoryId,
        categoryName: req.categoryName,
        serviceTitle: `${req.serviceName}${req.details?.quantityLitres ? ` (${req.details.quantityLitres})` : ''}`,
        waterPotability: req.details?.waterPotability || quote.waterPotability || null,
        city: req.city,
        address: req.address,
        scheduledDate: req.preferredDate,
        scheduledSlot: req.preferredTime,
        status: 'Booking confirmed',
        statusIndex: 2,
        amount: Number(quote.price) + Number(quote.additionalCharges || 0),
        additionalCharges: Number(quote.additionalCharges || 0),
        commissionRate: quote.commissionRate ?? 6,
        paymentStatus: 'Paid (Simulated Escrow)',
        paymentMethod,
        deliveryProof: null,
        completionEvidence: null,
        reviewed: false,
        createdAt: new Date().toISOString(),
        timeline: [
          { status: 'Request received', timestamp: formatDateTime(req.createdAt), note: 'Customer submitted requirement.' },
          { status: 'Quotation submitted', timestamp: formatDateTime(quote.createdAt), note: `${quote.providerName} submitted quotation.` },
          { status: 'Booking confirmed', timestamp: nowLabel, note: `Quote accepted via ${paymentMethod}.` },
        ],
      };

      saveStore(BOOKINGS_KEY, [newBooking, ...bookings]);
      saveStore(
        REQUESTS_KEY,
        requests.map((r) => (r.id === req.id ? { ...r, status: 'Booked' } : r))
      );
      saveStore(
        QUOTES_KEY,
        quotes.map((q) =>
          q.requestId === req.id
            ? { ...q, status: q.id === quoteId ? 'Accepted' : 'Declined' }
            : q
        )
      );

      return newBooking;
    }, 300);
  },

  // TODO(backend): Replace with PATCH /api/bookings/:id/status
  advanceBookingStatus(bookingId, nextStatus, { note = '', evidenceFileName = '' } = {}) {
    return simulateRequest(() => {
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      const nextIndex = BOOKING_STATUSES.indexOf(nextStatus);
      if (nextIndex === -1) throw new Error('Invalid booking status.');

      const updated = bookings.map((b) => {
        if (b.id !== bookingId) return b;
        const entry = {
          status: nextStatus,
          timestamp: formatDateTime(new Date().toISOString()),
          note: note || `Status updated to ${nextStatus}.`,
        };
        const evidence =
          evidenceFileName || nextStatus === 'Service completed'
            ? {
                fileName: evidenceFileName || b.completionEvidence?.fileName || 'work-completion-proof.jpg',
                uploadedAt: new Date().toISOString(),
                notes: note || 'Work completion / delivery proof uploaded.',
              }
            : b.completionEvidence;

        return {
          ...b,
          status: nextStatus,
          statusIndex: nextIndex,
          completionEvidence: evidence,
          paymentStatus: nextStatus === 'Closed' ? 'Settled' : b.paymentStatus,
          timeline: [...(b.timeline || []), entry],
        };
      });

      saveStore(BOOKINGS_KEY, updated);
      return updated.find((b) => b.id === bookingId);
    }, 240);
  },

  // TODO(backend): Replace with POST /api/bookings/:id/confirm-completion
  confirmCustomerCompletion(bookingId) {
    return this.advanceBookingStatus(bookingId, 'Closed', {
      note: 'Customer confirmed service completion. Provider settlement released (simulated).',
    });
  },

  // TODO(backend): Replace with POST /api/bookings/:id/cancel
  cancelBooking(bookingId, reason) {
    return simulateRequest(() => {
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      const updated = bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: 'Cancelled',
              paymentStatus: 'Refund Initiated (Simulated)',
              timeline: [
                ...(b.timeline || []),
                {
                  status: 'Cancelled',
                  timestamp: formatDateTime(new Date().toISOString()),
                  note: reason || 'Cancelled by user.',
                },
              ],
            }
          : b
      );
      saveStore(BOOKINGS_KEY, updated);
      return updated.find((b) => b.id === bookingId);
    }, 240);
  },

  // TODO(backend): Replace with GET /api/recurring?customerId=
  getRecurringSchedules(customerId) {
    return simulateRequest(() => {
      const all = loadStore(RECURRING_KEY, INITIAL_RECURRING);
      return customerId ? all.filter((r) => r.customerId === customerId) : all;
    }, 180);
  },

  // TODO(backend): Replace with POST /api/recurring
  createRecurringSchedule(payload) {
    return simulateRequest(() => {
      const all = loadStore(RECURRING_KEY, INITIAL_RECURRING);
      const item = {
        id: `REC-${Math.floor(310 + Math.random() * 600)}`,
        status: 'Active',
        ...payload,
      };
      saveStore(RECURRING_KEY, [item, ...all]);
      return item;
    }, 220);
  },

  // TODO(backend): Replace with PATCH /api/recurring/:id
  toggleRecurringStatus(id) {
    return simulateRequest(() => {
      const all = loadStore(RECURRING_KEY, INITIAL_RECURRING);
      const next = all.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Active' ? 'Paused' : 'Active' } : r
      );
      saveStore(RECURRING_KEY, next);
      return next.find((r) => r.id === id);
    }, 180);
  },
};
