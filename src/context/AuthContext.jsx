import { createContext, useCallback, useContext, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentSession());
  const [authLoading, setAuthLoading] = useState(false);

  const login = useCallback(async (credentials) => {
    setAuthLoading(true);
    try {
      const loggedIn = await authService.login(credentials);
      setUser(loggedIn);
      return loggedIn;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const registerCustomer = useCallback(async (payload) => {
    setAuthLoading(true);
    try {
      const created = await authService.registerCustomer(payload);
      setUser(created);
      return created;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const registerProvider = useCallback(async (payload) => {
    setAuthLoading(true);
    try {
      const created = await authService.registerProvider(payload);
      setUser(created);
      return created;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const updateUser = useCallback(async (updates) => {
    const next = await authService.updateProfile(updates);
    setUser(next);
    return next;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const dashboardPathForRole = useCallback((role = user?.role) => {
    switch (role) {
      case 'business':
        return '/business';
      case 'provider':
        return '/provider';
      case 'admin':
        return '/admin';
      case 'customer':
        return '/customer';
      default:
        return '/';
    }
  }, [user?.role]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        role: user?.role || 'visitor',
        authLoading,
        login,
        registerCustomer,
        registerProvider,
        updateUser,
        logout,
        dashboardPathForRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
