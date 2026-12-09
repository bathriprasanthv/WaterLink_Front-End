import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, Scale } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { requestService } from '../../services/requestService';
import { bookingService } from '../../services/bookingService';
import { calculateCommission } from '../../utils/commissionCalculator';
import { formatINR } from '../../utils/formatters';
import { Badge, Breadcrumbs, Button, Card, ErrorState, Spinner } from '../../components/ui';

export default function RequestDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [acceptingId, setAcceptingId] = useState(null);

  useEffect(() => {
    setLoading(true);
    requestService
      .getRequestById(id)
      .then((res) => {
        setRequest(res.request);
        setQuotes(res.quotes);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAcceptQuote = async (quoteId) => {
    setAcceptingId(quoteId);
    try {
      const booking = await bookingService.confirmBookingFromQuote({
        quoteId,
        customerId: user?.id,
        customerName: user?.name,
      });
      toast.success('Booking confirmed', `Booking ${booking.id} created via simulated escrow.`);
      navigate(`/customer/bookings/${booking.id}`);
    } catch (err) {
      toast.error('Could not confirm booking', err.message);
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

  if (error || !request) {
    return <ErrorState title="Request not found" message={error || 'Unable to load request.'} />;
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Requests', href: '/customer/requests' },
          { label: request.id },
        ]}
      />

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono text-ink-muted">{request.id}</span>
              <Badge variant="aqua">{request.status}</Badge>
            </div>
            <h1 className="text-xl font-display font-black text-ink">{request.serviceName}</h1>
            <p className="text-sm text-ink-secondary mt-1">
              {request.categoryName} · {request.city} · {request.preferredDate} ({request.preferredTime})
            </p>
            <p className="text-xs text-ink-muted mt-1">{request.address}</p>
          </div>
          {quotes.length > 1 && (
            <Link to={`/customer/compare/${request.id}`}>
              <Button variant="outline" size="sm" leftIcon={<Scale className="w-4 h-4" />}>
                Side-by-Side Compare ({quotes.length})
              </Button>
            </Link>
          )}
        </div>
      </Card>

      <div>
        <h2 className="text-lg font-display font-bold text-ink mb-3">
          Received Quotations ({quotes.length})
        </h2>
        {quotes.length === 0 ? (
          <Card>
            <p className="text-sm text-ink-secondary">
              Providers are reviewing your request. Quotations will appear here as they arrive.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quotes.map((q) => {
              const total = Number(q.price || 0) + Number(q.additionalCharges || 0);
              const calc = calculateCommission(total, q.commissionRate);
              return (
                <Card key={q.id} className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-display font-bold text-ink">{q.providerName}</h3>
                      <Badge variant={q.status === 'Accepted' ? 'success' : 'neutral'}>{q.status}</Badge>
                    </div>
                    <p className="text-2xl font-display font-black text-ink">{formatINR(total)}</p>
                    <p className="text-xs text-ink-muted mt-1">
                      Includes {q.commissionRate}% platform fee ({formatINR(calc.commissionAmount)}) · Estimated: {q.estimatedTime || 'Same day'}
                    </p>
                    {q.notes && <p className="text-sm text-ink-secondary mt-3">{q.notes}</p>}
                  </div>

                  {q.status === 'Submitted' && request.status !== 'Booked' && (
                    <Button
                      fullWidth
                      loading={acceptingId === q.id}
                      onClick={() => handleAcceptQuote(q.id)}
                      leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    >
                      Accept Quote &amp; Book
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
