import { Bell, CheckCheck } from 'lucide-react';
import { useNotifications } from '../../context/NotificationsContext';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function NotificationsPage() {
  const { notifications, loading, markAsRead, markAllRead } = useNotifications();

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-black text-ink">Notifications</h1>
          <p className="text-sm text-ink-secondary">Quotes, booking status updates, and platform alerts.</p>
        </div>
        {notifications.length > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead} leftIcon={<CheckCheck className="w-4 h-4" />}>
            Mark All Read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState title="All caught up" message="No notifications right now." />
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <Card
              key={n.id}
              className={`flex items-start justify-between gap-4 ${!n.read ? 'border-aqua-400 bg-aqua-50/30 dark:bg-aqua-950/20' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-ink">{n.title}</h2>
                    {!n.read && <Badge variant="aqua">New</Badge>}
                  </div>
                  <p className="text-xs text-ink-secondary mt-0.5">{n.message}</p>
                  <p className="text-[11px] text-ink-muted mt-1">{n.createdAt}</p>
                </div>
              </div>
              {!n.read && (
                <Button size="xs" variant="ghost" onClick={() => markAsRead(n.id)}>
                  Mark read
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
