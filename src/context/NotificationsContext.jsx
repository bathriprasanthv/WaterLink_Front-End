import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { accountService } from '../services/accountService';
import { useAuth } from './AuthContext';

const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
  const { role, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setNotifications([]);
      return;
    }
    setLoading(true);
    try {
      const targetRole = role === 'business' ? 'customer' : role;
      const items = await accountService.getNotifications(targetRole);
      setNotifications(items);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, role]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markAsRead = useCallback(async (id) => {
    const updated = await accountService.markNotificationRead(id);
    const targetRole = role === 'business' ? 'customer' : role;
    setNotifications(updated.filter((n) => n.role === targetRole || n.role === 'all'));
  }, [role]);

  const markAllRead = useCallback(async () => {
    const targetRole = role === 'business' ? 'customer' : role;
    const updated = await accountService.markAllNotificationsRead(targetRole);
    setNotifications(updated.filter((n) => n.role === targetRole || n.role === 'all'));
  }, [role]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationsContext.Provider
      value={{ notifications, unreadCount, loading, refresh, markAsRead, markAllRead }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider');
  return ctx;
}
