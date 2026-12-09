import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { bookingService } from '../../services/bookingService';
import { BOOKING_STATUSES } from '../../utils/constants';
import { formatINR } from '../../utils/formatters';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function ProviderBookingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    bookingService
      .getBookings({ providerId: user?.providerId })
      .then(setBookings)
      .finally(() => setLoading(false));
  }, [user?.providerId]);

  const handleAdvance = async (booking) => {
    const idx = BOOKING_STATUSES.indexOf(booking.status);
    if (idx === -1 || idx >= BOOKING_STATUSES.length - 1) return;
    const nextStatus = BOOKING_STATUSES[idx + 1];
    setUpdatingId(booking.id);
    try {
      const updated = await bookingService.advanceBookingStatus(booking.id, nextStatus);
      setBookings((prev) => prev.map((b) => (b.id === booking.id ? updated : b)));
      toast.success('Status updated', `Booking ${booking.id} moved to "${nextStatus}".`);
    } catch (err) {
      toast.error('Update failed', err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">Bookings &amp; Status Updates</h1>
        <p className="text-sm text-ink-secondary">Advance active jobs through the 9-stage fulfillment workflow.</p>
      </div>

      {bookings.length === 0 ? (
        <EmptyState title="No bookings assigned yet" message="Accepted quotations will appear here." />
      ) : (
        <div className="space-y-3">
          {bookings.map((bk) => {
            const idx = BOOKING_STATUSES.indexOf(bk.status);
            const nextStatus = idx >= 0 && idx < BOOKING_STATUSES.length - 1 ? BOOKING_STATUSES[idx + 1] : null;
            return (
              <Card key={bk.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-ink-muted">{bk.id}</span>
                    <Badge variant={bk.status === 'Closed' ? 'success' : 'aqua'}>{bk.status}</Badge>
                  </div>
                  <h2 className="text-base font-display font-bold text-ink">{bk.serviceTitle}</h2>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Customer: {bk.customerName} · {bk.city} · {bk.scheduledDate}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-bold text-ink">{formatINR(bk.amount)}</span>
                  {nextStatus && (
                    <Button
                      size="sm"
                      loading={updatingId === bk.id}
                      onClick={() => handleAdvance(bk)}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Mark: {nextStatus}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
