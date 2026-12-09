import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { Badge, Button, Card, EmptyState, Spinner } from '../../components/ui';

export default function MyRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    requestService
      .getRequests({ customerId: user?.id })
      .then(setRequests)
      .finally(() => setLoading(false));
  }, [user?.id]);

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
          <h1 className="text-2xl font-display font-black text-ink">My Service Requests</h1>
          <p className="text-sm text-ink-secondary">Track open enquiries and compare received provider quotations.</p>
        </div>
        <Link to="/customer/requests/new">
          <Button leftIcon={<PlusCircle className="w-4 h-4" />}>New Request</Button>
        </Link>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          title="No service requests yet"
          message="Submit your first water service requirement to start receiving quotations."
          action={{ label: 'Create Request', onClick: () => (window.location.href = '/customer/requests/new') }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((req) => (
            <Card key={req.id} hover className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-ink-muted">{req.id}</span>
                  <Badge variant={req.status === 'Booked' ? 'success' : 'aqua'}>{req.status}</Badge>
                </div>
                <h2 className="text-base font-display font-bold text-ink">{req.serviceName}</h2>
                <p className="text-xs text-ink-secondary mt-1">{req.categoryName} · {req.city}</p>
                <p className="text-xs text-ink-muted mt-1">Preferred: {req.preferredDate} ({req.preferredTime})</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-surface-border">
                <Link to={`/customer/compare/${req.id}`} className="text-xs font-semibold text-aqua-600 dark:text-aqua-400">
                  Compare Quotes
                </Link>
                <Link to={`/customer/requests/${req.id}`}>
                  <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
