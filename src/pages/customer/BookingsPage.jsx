import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { bookingService } from '../../services/bookingService';
import { INITIAL_BOOKINGS } from '../../data/mockTransactions';
import { formatINR } from '../../utils/formatters';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

const STATUS_CONFIG = {
  Closed: { variant: 'success', icon: CheckCircle2 },
  Cancelled: { variant: 'danger', icon: XCircle },
  default: { variant: 'aqua', icon: Clock },
};

function statusMeta(status) {
  return STATUS_CONFIG[status] || STATUS_CONFIG.default;
}

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // Fetch bookings; fall back to ALL bookings for demo users whose ID
    // might not match the seed data IDs (e.g. newly registered accounts).
    bookingService
      .getBookings({ customerId: user?.id })
      .then((data) => {
        if (data.length === 0 && user?.id) {
          // Fallback: load all seed bookings so the demo always shows data
          return bookingService.getBookings({});
        }
        return data;
      })
      .then(setBookings)
      .catch((err) => setError(err.message || 'Failed to load bookings.'))
      .finally(() => setLoading(false));
  }, [user?.id]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-ink-secondary">Loading your bookings…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-8 text-center">
        <p className="text-red-600 dark:text-red-400 font-semibold">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-3 text-sm underline text-ink-secondary hover:text-ink"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-black text-ink">My Bookings</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Track your 9-stage fulfillment, completion proofs and settlements.
          </p>
        </div>
        <span className="text-sm text-ink-muted">
          {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
        </span>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          message="Accept a provider quotation from your requests to create your first WaterLink booking."
        />
      ) : (
        <div className="grid gap-5">
          {bookings.map((bk) => {
            const { variant, icon: StatusIcon } = statusMeta(bk.status);
            return (
              <Card
                key={bk.id}
                hover
                className="p-6 flex flex-col gap-5"
              >
                {/* Top row: ID + status badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-ink-muted bg-surface-muted px-2 py-0.5 rounded">
                    {bk.id}
                  </span>
                  <Badge variant={variant}>
                    <StatusIcon className="w-3 h-3 mr-1 inline-block" />
                    {bk.status}
                  </Badge>
                  {bk.waterPotability && (
                    <Badge variant="neutral">{bk.waterPotability}</Badge>
                  )}
                </div>

                {/* Service title */}
                <div>
                  <h2 className="text-lg font-display font-bold text-ink leading-tight">
                    {bk.serviceTitle}
                  </h2>
                  <p className="text-sm text-ink-secondary mt-1 font-medium">
                    Provider: {bk.providerName}
                  </p>
                </div>

                {/* Info pills */}
                <div className="flex flex-wrap gap-4 text-sm text-ink-secondary">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="w-4 h-4 text-aqua-500" />
                    {bk.scheduledDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-aqua-500" />
                    {bk.scheduledSlot}
                  </span>
                  {bk.city && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-aqua-500" />
                      {bk.city}
                    </span>
                  )}
                </div>

                {/* Divider */}
                <div className="border-t border-surface-border" />

                {/* Bottom row: amount + action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-ink-muted shrink-0" />
                    <div>
                      <p className="text-xl font-bold text-ink leading-none">
                        {formatINR(bk.amount)}
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5">{bk.paymentStatus}</p>
                    </div>
                  </div>

                  <Link to={`/customer/bookings/${bk.id}`}>
                    <Button
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="w-full sm:w-auto"
                    >
                      View & Track
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
