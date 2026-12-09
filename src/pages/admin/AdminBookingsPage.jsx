import { useEffect, useState } from 'react';
import { bookingService } from '../../services/bookingService';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, Spinner } from '../../components/ui';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService
      .getBookings()
      .then(setBookings)
      .finally(() => setLoading(false));
  }, []);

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
        <h1 className="text-2xl font-display font-black text-ink">Booking Monitor ({bookings.length})</h1>
        <p className="text-sm text-ink-secondary">Live marketplace bookings across all cities and categories.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-surface-border text-xs text-ink-muted uppercase">
              <tr>
                <th className="py-2.5 pr-4">ID</th>
                <th className="py-2.5 pr-4">Service</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Provider</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-mono text-xs text-ink">{b.id}</td>
                  <td className="py-3 pr-4 text-ink">{b.serviceTitle}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{b.customerName}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{b.providerName}</td>
                  <td className="py-3 pr-4 font-semibold text-ink">{formatINR(b.amount)}</td>
                  <td className="py-3"><Badge variant="aqua">{b.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
