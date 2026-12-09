import { SERVICE_CATEGORIES } from '../data/categories';
import {
  DEMO_USERS,
  INITIAL_ADS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BOOKINGS,
  INITIAL_DISPUTES,
  INITIAL_FRAUD_ALERTS,
} from '../data/mockTransactions';
import { MOCK_PROVIDERS } from '../data/providers';
import { COMMISSION_SCHEDULE } from '../utils/constants';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const PROVIDERS_KEY = 'providers_catalog';
const COMMISSIONS_KEY = 'commission_schedule';
const ADS_KEY = 'ads_campaigns';
const FRAUD_KEY = 'fraud_alerts';
const AUDIT_KEY = 'audit_logs';
const DISPUTES_KEY = 'disputes_list';
const BOOKINGS_KEY = 'service_bookings';
const USERS_KEY = 'users_registry';

export const adminService = {
  // TODO(backend): Replace with GET /api/admin/overview
  getAdminDashboardStats() {
    return simulateRequest(() => {
      const providers = loadStore(PROVIDERS_KEY, MOCK_PROVIDERS);
      const bookings = loadStore(BOOKINGS_KEY, INITIAL_BOOKINGS);
      const disputes = loadStore(DISPUTES_KEY, INITIAL_DISPUTES);
      const fraud = loadStore(FRAUD_KEY, INITIAL_FRAUD_ALERTS);
      const gmv = bookings.reduce((sum, b) => sum + Number(b.amount || 0), 0);
      const commissionEarned = bookings.reduce(
        (sum, b) => sum + Math.round((Number(b.amount || 0) * Number(b.commissionRate || 6)) / 100),
        0
      );

      return {
        totalProviders: providers.length,
        pendingVerifications: providers.filter((p) => p.verificationStatus === 'Pending').length,
        totalBookings: bookings.length,
        openDisputes: disputes.filter((d) => !d.status.startsWith('Resolved')).length,
        fraudAlerts: fraud.filter((f) => f.status !== 'Resolved').length,
        gmv,
        commissionEarned,
        categoryChart: [
          { name: 'Water Supply', bookings: 42 },
          { name: 'Borewell', bookings: 18 },
          { name: 'Plumbing', bookings: 31 },
          { name: 'RO / Purify', bookings: 25 },
          { name: 'Tank Clean', bookings: 21 },
          { name: 'STP / Testing', bookings: 14 },
        ],
      };
    }, 210);
  },

  // TODO(backend): Replace with GET /api/admin/customers
  getCustomers() {
    return simulateRequest(() => {
      const users = loadStore(USERS_KEY, DEMO_USERS);
      return users.filter((u) => u.role === 'customer' || u.role === 'business');
    }, 180);
  },

  // TODO(backend): Replace with GET /api/admin/verification-queue
  getAllProvidersForAdmin() {
    return simulateRequest(() => loadStore(PROVIDERS_KEY, MOCK_PROVIDERS), 180);
  },

  // TODO(backend): Replace with PATCH /api/admin/providers/:id/verification
  updateVerificationStatus(providerId, status, note = '') {
    return simulateRequest(() => {
      const providers = loadStore(PROVIDERS_KEY, MOCK_PROVIDERS);
      const target = providers.find((p) => p.id === providerId);
      const next = providers.map((p) =>
        p.id === providerId ? { ...p, verificationStatus: status } : p
      );
      saveStore(PROVIDERS_KEY, next);

      const logs = loadStore(AUDIT_KEY, INITIAL_AUDIT_LOGS);
      const entry = {
        id: `AUD-${Math.floor(910 + Math.random() * 900)}`,
        actor: 'Admin (Operations)',
        action: `Verification → ${status}`,
        target: `${target?.name || providerId}${note ? ` (${note})` : ''}`,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      saveStore(AUDIT_KEY, [entry, ...logs]);
      return next.find((p) => p.id === providerId);
    }, 240);
  },

  // TODO(backend): Replace with GET /api/admin/categories
  getCategories() {
    return simulateRequest(() => SERVICE_CATEGORIES, 140);
  },

  // TODO(backend): Replace with GET /api/admin/commissions
  getCommissionConfig() {
    return simulateRequest(() => loadStore(COMMISSIONS_KEY, COMMISSION_SCHEDULE), 160);
  },

  // TODO(backend): Replace with PATCH /api/admin/commissions/:categoryId
  updateCommissionRate(categoryId, defaultRate) {
    return simulateRequest(() => {
      const all = loadStore(COMMISSIONS_KEY, COMMISSION_SCHEDULE);
      const next = all.map((c) =>
        c.id === categoryId ? { ...c, defaultRate: Number(defaultRate) } : c
      );
      saveStore(COMMISSIONS_KEY, next);

      const logs = loadStore(AUDIT_KEY, INITIAL_AUDIT_LOGS);
      saveStore(AUDIT_KEY, [
        {
          id: `AUD-${Math.floor(910 + Math.random() * 900)}`,
          actor: 'Admin (Finance)',
          action: 'Updated Commission Rate',
          target: `${categoryId} set to ${defaultRate}%`,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        },
        ...logs,
      ]);
      return next;
    }, 200);
  },

  // TODO(backend): Replace with GET /api/admin/ads
  getAds() {
    return simulateRequest(() => loadStore(ADS_KEY, INITIAL_ADS), 160);
  },

  // TODO(backend): Replace with PATCH /api/admin/ads/:id
  toggleAdStatus(adId) {
    return simulateRequest(() => {
      const all = loadStore(ADS_KEY, INITIAL_ADS);
      const next = all.map((a) =>
        a.id === adId ? { ...a, status: a.status === 'Active' ? 'Paused' : 'Active' } : a
      );
      saveStore(ADS_KEY, next);
      return next;
    }, 180);
  },

  // TODO(backend): Replace with PATCH /api/admin/disputes/:id
  resolveDispute(disputeId, resolution) {
    return simulateRequest(() => {
      const all = loadStore(DISPUTES_KEY, INITIAL_DISPUTES);
      const next = all.map((d) =>
        d.id === disputeId ? { ...d, status: `Resolved — ${resolution}` } : d
      );
      saveStore(DISPUTES_KEY, next);
      return next.find((d) => d.id === disputeId);
    }, 220);
  },

  // TODO(backend): Replace with GET /api/admin/fraud-alerts
  getFraudAlerts() {
    return simulateRequest(() => loadStore(FRAUD_KEY, INITIAL_FRAUD_ALERTS), 170);
  },

  // TODO(backend): Replace with PATCH /api/admin/fraud-alerts/:id
  updateFraudAlert(id, status) {
    return simulateRequest(() => {
      const all = loadStore(FRAUD_KEY, INITIAL_FRAUD_ALERTS);
      const next = all.map((f) => (f.id === id ? { ...f, status } : f));
      saveStore(FRAUD_KEY, next);
      return next;
    }, 180);
  },

  // TODO(backend): Replace with GET /api/admin/audit-logs
  getAuditLogs() {
    return simulateRequest(() => loadStore(AUDIT_KEY, INITIAL_AUDIT_LOGS), 150);
  },
};
