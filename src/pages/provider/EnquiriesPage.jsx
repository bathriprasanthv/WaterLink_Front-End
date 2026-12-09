import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function EnquiriesPage() {
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    requestService
      .getEnquiriesForProvider({ providerId: user?.providerId, categoryIds: user?.categoryIds || [] })
      .then(setEnquiries)
      .finally(() => setLoading(false));
  }, [user?.providerId, user?.categoryIds]);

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
        <h1 className="text-2xl font-display font-black text-ink">Enquiries Inbox</h1>
        <p className="text-sm text-ink-secondary">Customer service requests matching your categories.</p>
      </div>

      {enquiries.length === 0 ? (
        <EmptyState title="No matching enquiries" message="Update your service categories to receive more leads." />
      ) : (
        <div className="space-y-3">
          {enquiries.map((enq) => (
            <Card key={enq.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-ink-muted">{enq.id}</span>
                  <Badge variant={enq.myQuote ? 'success' : 'aqua'}>
                    {enq.myQuote ? `Quoted (${enq.myQuote.status})` : enq.status}
                  </Badge>
                </div>
                <h2 className="text-base font-display font-bold text-ink">{enq.serviceName}</h2>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {enq.customerName} · {enq.city} · {enq.preferredDate} ({enq.preferredTime})
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{enq.address}</p>
              </div>
              <Link to={`/provider/enquiries/${enq.id}/quote`} className="shrink-0">
                <Button size="sm" variant={enq.myQuote ? 'outline' : 'primary'} rightIcon={<ArrowRight className="w-4 h-4" />}>
                  {enq.myQuote ? 'View Quote' : 'Submit Quotation'}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
