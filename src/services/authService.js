import { DEMO_USERS } from '../data/mockTransactions';
import { loadStore, saveStore, simulateRequest } from './apiClient';

const SESSION_KEY = 'auth_session';
const USERS_KEY = 'users_registry';

export const authService = {
  // TODO(backend): Replace with GET /api/auth/demo-accounts (dev-only) or remove in production
  getDemoAccounts() {
    return simulateRequest(() => DEMO_USERS, 80);
  },

  // TODO(backend): Replace with GET /api/auth/me using HTTP-only session cookie or JWT
  getCurrentSession() {
    return loadStore(SESSION_KEY, null);
  },

  // TODO(backend): Replace with POST /api/auth/login
  async login({ email, password, roleHint }) {
    return simulateRequest(() => {
      const users = loadStore(USERS_KEY, DEMO_USERS);
      const found =
        users.find((u) => u.email.toLowerCase() === String(email || '').trim().toLowerCase()) ||
        (roleHint ? users.find((u) => u.role === roleHint) : null);

      if (!found || !password || password.length < 4) {
        throw new Error('Invalid demo credentials. Use one of the demo accounts or enter at least 4 characters.');
      }

      saveStore(SESSION_KEY, found);
      return found;
    }, 280);
  },

  // TODO(backend): Replace with POST /api/auth/register/customer
  async registerCustomer(payload) {
    return simulateRequest(() => {
      const users = loadStore(USERS_KEY, DEMO_USERS);
      const exists = users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase());
      if (exists) {
        throw new Error('An account with this email already exists in demo storage.');
      }
      const isBusinessRole = ['business', 'industry', 'apartment', 'institution', 'construction'].includes(
        String(payload.customerType || '').toLowerCase()
      );
      const newUser = {
        id: `user-${Date.now()}`,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        role: isBusinessRole ? 'business' : 'customer',
        customerType: payload.customerType,
        plan: isBusinessRole ? 'Business Plan (Trial)' : 'Basic Access (₹0)',
        city: payload.city || 'Namakkal',
        avatarInitials: payload.name
          .split(' ')
          .map((p) => p[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      };
      const updated = [...users, newUser];
      saveStore(USERS_KEY, updated);
      saveStore(SESSION_KEY, newUser);
      return newUser;
    }, 320);
  },

  // TODO(backend): Replace with POST /api/auth/register/provider
  async registerProvider(payload) {
    return simulateRequest(() => {
      const users = loadStore(USERS_KEY, DEMO_USERS);
      const newUser = {
        id: `user-prov-${Date.now()}`,
        providerId: `prov-${Date.now()}`,
        name: payload.businessName,
        email: payload.email,
        phone: payload.phone,
        role: 'provider',
        providerType: payload.providerType,
        categoryIds: payload.categoryIds || [],
        serviceAreas: payload.serviceAreas || [payload.city],
        verificationStatus: 'Pending',
        plan: 'Free Plan (₹0)',
        city: payload.city || 'Namakkal',
        avatarInitials: payload.businessName
          .split(' ')
          .map((p) => p[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      };
      saveStore(USERS_KEY, [...users, newUser]);
      saveStore(SESSION_KEY, newUser);
      return newUser;
    }, 340);
  },

  // TODO(backend): Replace with POST /api/auth/forgot-password (SMS/Email OTP provider)
  async requestPasswordReset(identifier) {
    return simulateRequest(() => {
      if (!identifier) throw new Error('Please enter an email or phone number.');
      return {
        sent: true,
        simulatedMessage: `Simulated password reset instructions sent to ${identifier}. (No real SMS/email dispatched)`,
      };
    }, 260);
  },

  // TODO(backend): Replace with PATCH /api/users/me
  async updateProfile(updates) {
    return simulateRequest(() => {
      const current = loadStore(SESSION_KEY, null);
      if (!current) throw new Error('Not authenticated.');
      const next = { ...current, ...updates };
      saveStore(SESSION_KEY, next);
      return next;
    }, 220);
  },

  // TODO(backend): Replace with POST /api/auth/logout
  async logout() {
    return simulateRequest(() => {
      saveStore(SESSION_KEY, null);
      return true;
    }, 100);
  },
};
