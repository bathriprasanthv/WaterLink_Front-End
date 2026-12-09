import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationsContext';
import { formatRelativeTime } from '../../utils/formatters';

export function NotificationBell() {
  const { notifications, unreadCount, markAsRead, markAllRead } = useNotifications();
  const { role } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const notifPage =
    role === 'provider'
      ? '/provider/enquiries'
      : role === 'admin'
      ? '/admin'
      : '/customer/notifications';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open notifications"
        className="relative p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-aqua-500 text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-panel bg-surface-card border border-surface-border shadow-elevated z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between">
            <span className="font-display font-bold text-sm text-ink">Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs font-medium text-aqua-600 dark:text-aqua-400 hover:underline inline-flex items-center gap-1"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-surface-border scrollbar-thin">
            {notifications.length === 0 ? (
              <p className="p-6 text-center text-xs text-ink-muted">No notifications right now.</p>
            ) : (
              notifications.slice(0, 6).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    markAsRead(n.id);
                    setOpen(false);
                    if (n.link) navigate(n.link);
                  }}
                  className={`w-full text-left px-4 py-3 hover:bg-surface-muted/60 transition-colors ${
                    !n.read ? 'bg-aqua-50/40 dark:bg-aqua-950/30' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-ink">{n.title}</p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-aqua-500 shrink-0 mt-1" />}
                  </div>
                  <p className="text-xs text-ink-secondary mt-1 line-clamp-2">{n.message}</p>
                  <p className="text-[11px] text-ink-muted mt-1">{formatRelativeTime(n.createdAt)}</p>
                </button>
              ))
            )}
          </div>
          <div className="px-4 py-2.5 border-t border-surface-border bg-surface-muted/40 text-center">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate(notifPage);
              }}
              className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline"
            >
              View full activity center
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
