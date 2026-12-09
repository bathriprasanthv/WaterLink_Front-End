import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { bookingService } from '../../services/bookingService';
import { calculateCommission } from '../../utils/commissionCalculator';
import { formatINR } from '../../utils/formatters';
import { Badge, Breadcrumbs, Button, Card, ErrorState, Spinner } from '../../components/ui';
import { BookingStatusTracker } from '../../components/marketplace/BookingStatusTracker';

export default function BookingDetailPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Try to find the booking by id; also try fetching all bookings as fallback
    // so the demo works even when visiting a URL directly.
    bookingService
      .getBookingById(id)
      .then(setBooking)
      .catch(() =>
        bookingService.getBookings({}).then((all) => {
          const found = all.find((b) => b.id === id);
          if (found) setBooking(found);
          else setError('Booking record not found.');
        })
      )
      .catch((err) => setError(err.message || 'Unable to load booking.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleConfirmCompletion = async () => {
    setBusy(true);
    try {
      const updated = await bookingService.confirmCustomerCompletion(booking.id);
      setBooking(updated);
      toast.success('Completion confirmed', 'Escrow settlement released to provider (simulated).');
    } catch (err) {
      toast.error('Failed', err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = async () => {
    setBusy(true);
    try {
      const updated = await bookingService.cancelBooking(booking.id, 'Cancelled by customer.');
      setBooking(updated);
      toast.info('Booking cancelled', 'Refund initiated in simulated escrow.');
    } catch (err) {
      toast.error('Cancel failed', err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-ink-secondary">Loading booking details…</p>
      </div>
    );
  }

  if (error || !booking) {
    return <ErrorState title="Booking not found" message={error || 'Unable to load booking.'} />;
  }

  const calc = calculateCommission(booking.amount, booking.commissionRate);
  const canConfirm = ['Service completed', 'Customer confirmation pending'].includes(booking.status);
  const canCancel = ['Request received', 'Quotation submitted', 'Booking confirmed', 'Provider assigned'].includes(booking.status);

  const statusVariant =
    booking.status === 'Closed' ? 'success' : booking.status === 'Cancelled' ? 'danger' : 'aqua';

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Bookings', href: '/customer/bookings' },
          { label: booking.id },
        ]}
      />

      {/* Hero Card */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          {/* Title + badges */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-mono text-ink-muted bg-surface-muted px-2 py-0.5 rounded">
                {booking.id}
              </span>
              <Badge variant={statusVariant}>{booking.status}</Badge>
              {booking.waterPotability && (
                <Badge variant="neutral">{booking.waterPotability}</Badge>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-black text-ink leading-tight">
              {booking.serviceTitle}
            </h1>
            <p className="text-base text-ink-secondary mt-2">
              Provider: <strong className="text-ink">{booking.providerName}</strong>
            </p>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-5 text-sm text-ink-secondary">
            <span className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-aqua-500" />
              {booking.scheduledDate}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-aqua-500" />
              {booking.scheduledSlot}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-aqua-500" />
              {booking.address}, {booking.city}
            </span>
          </div>

          {/* Action buttons */}
          {(canConfirm || canCancel) && (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-surface-border">
              {canConfirm && (
                <Button
                  loading={busy}
                  onClick={handleConfirmCompletion}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  size="md"
                >
                  Confirm Completion
                </Button>
              )}
              {canCancel && (
                <Button
                  variant="outline"
                  loading={busy}
                  onClick={handleCancel}
                  leftIcon={<XCircle className="w-4 h-4" />}
                  size="md"
                >
                  Cancel Booking
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Fulfillment Tracker */}
      <Card className="p-6 sm:p-8">
        <h2 className="text-lg font-display font-bold text-ink mb-6">
          9-Stage Fulfillment Tracker
        </h2>
        <BookingStatusTracker currentStatus={booking.status} timeline={booking.timeline} />
      </Card>

      {/* Payment + Evidence */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-5">
            <Wallet className="w-5 h-5 text-aqua-500" />
            <h2 className="text-base font-display font-bold text-ink">
              Payment &amp; Commission
            </h2>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-surface-border">
              <span className="text-ink-secondary">Gross Booking Amount</span>
              <span className="font-semibold text-ink">{formatINR(calc.grossAmount)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-surface-border">
              <span className="text-ink-secondary">
                Platform Commission ({calc.commissionRate}%)
              </span>
              <span className="text-ink">{formatINR(calc.commissionAmount)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-surface-border">
              <span className="text-ink-secondary">Provider Net Settlement</span>
              <span className="text-ink">{formatINR(calc.providerNet)}</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-ink-secondary">Payment Status</span>
              <Badge variant="aqua">{booking.paymentStatus}</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-5">
            <FileCheck2 className="w-5 h-5 text-aqua-500" />
            <h2 className="text-base font-display font-bold text-ink">Completion Evidence</h2>
          </div>
          {booking.completionEvidence ? (
            <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <FileCheck2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-ink text-sm">
                  {booking.completionEvidence.fileName}
                </p>
                <p className="text-xs text-ink-secondary mt-1">
                  {booking.completionEvidence.notes}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-surface-muted border border-surface-border text-sm text-ink-secondary">
              No completion proof uploaded yet. The provider will upload proof once work is done.
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
