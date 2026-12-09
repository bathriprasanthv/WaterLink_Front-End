import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { accountService } from '../../services/accountService';
import { Badge, Card, EmptyState, RatingStars, Spinner } from '../../components/ui';

export default function ProviderReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountService
      .getReviews({ providerId: user?.providerId })
      .then(setReviews)
      .finally(() => setLoading(false));
  }, [user?.providerId]);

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
        <h1 className="text-2xl font-display font-black text-ink">Customer Reviews</h1>
        <p className="text-sm text-ink-secondary">Verified feedback from completed WaterLink bookings.</p>
      </div>

      {reviews.length === 0 ? (
        <EmptyState title="No reviews yet" message="Completed bookings allow customers to leave verified ratings." />
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <Card key={r.id}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <p className="text-sm font-bold text-ink">{r.customerName}</p>
                  <p className="text-xs text-ink-muted">{r.city} · {r.createdAt}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success">Verified</Badge>
                  <RatingStars rating={r.rating} size="sm" showCount={false} />
                </div>
              </div>
              <p className="text-sm text-ink-secondary">{r.comment}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
