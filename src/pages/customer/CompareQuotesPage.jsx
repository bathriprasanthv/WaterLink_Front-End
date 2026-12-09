import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { requestService } from '../../services/requestService';
import { bookingService } from '../../services/bookingService';
import { formatINR } from '../../utils/formatters';
import { Badge, Breadcrumbs, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function CompareQuotesPage() {
  const { requestId } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState(null);

  useEffect(() => {
    requestService
      .getQuotesForRequest(requestId)
      .then(setQuotes)
      .finally(() => setLoading(false));
  }, [requestId]);

  const handleBook = async (quoteId) => {
    setAcceptingId(quoteId);
    try {
      const bk = await bookingService.confirmBookingFromQuote({
        quoteId,
        customerId: user?.id,
        customerName: user?.name,
      });
      toast.success('Booking confirmed', `Booking ${bk.id} created.`);
      navigate(`/customer/bookings/${bk.id}`);
    } catch (err) {
      toast.error('Booking failed', err.message);
    } finally {
      setAcceptingId(null);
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
      <Breadcrumbs
        items={[
          { label: 'Requests', href: '/customer/requests' },
          { label: requestId, href: `/customer/requests/${requestId}` },
          { label: 'Compare Quotes' },
        ]}
      />
      <h1 className="text-2xl font-display font-black text-ink">Compare Quotations — {requestId}</h1>

      {quotes.length === 0 ? (
        <EmptyState title="No quotes to compare yet" message="Check back once providers submit quotations." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quotes.map((q) => {
            const total = Number(q.price || 0) + Number(q.additionalCharges || 0);
            return (
              <Card key={q.id} className="flex flex-col justify-between gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-ink">{q.providerName}</h2>
                    <Badge variant="aqua">{q.status}</Badge>
                  </div>
                  <p className="text-2xl font-display font-black text-ink">{formatINR(total)}</p>
                  <div className="text-xs text-ink-secondary space-y-1 pt-2 border-t border-surface-border">
                    <p>Base Price: {formatINR(q.price)}</p>
                    <p>Additional Charges: {formatINR(q.additionalCharges || 0)}</p>
                    <p>Platform Commission: {q.commissionRate}% (included)</p>
                    <p>Turnaround: {q.estimatedTime || 'Standard'}</p>
                  </div>
                  {q.notes && <p className="text-xs text-ink-muted pt-2">{q.notes}</p>}
                </div>
                <Button
                  fullWidth
                  loading={acceptingId === q.id}
                  disabled={q.status !== 'Submitted'}
                  onClick={() => handleBook(q.id)}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  {q.status === 'Accepted' ? 'Accepted' : 'Select & Book'}
                </Button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
