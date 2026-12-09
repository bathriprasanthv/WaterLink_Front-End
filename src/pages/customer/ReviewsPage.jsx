import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { bookingService } from '../../services/bookingService';
import { accountService } from '../../services/accountService';
import { Badge, Button, Card, RatingStars, Select, Spinner, Textarea } from '../../components/ui';

export default function ReviewsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');

  useEffect(() => {
    Promise.all([
      bookingService.getBookings({ customerId: user?.id }),
      accountService.getReviews(),
    ])
      .then(([bks, revs]) => {
        setBookings(bks);
        setReviews(revs);
        const eligible = bks.find(
          (b) => !b.reviewed && ['Service completed', 'Customer confirmation pending', 'Closed'].includes(b.status)
        );
        if (eligible) setSelectedBooking(eligible.id);
      })
      .finally(() => setLoading(false));
  }, [user?.id]);

  const eligibleBookings = bookings.filter(
    (b) => !b.reviewed && ['Service completed', 'Customer confirmation pending', 'Closed'].includes(b.status)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bk = bookings.find((b) => b.id === selectedBooking);
    if (!bk) return;
    try {
      const created = await accountService.submitReview({
        bookingId: bk.id,
        providerId: bk.providerId,
        customerName: user?.name,
        city: user?.city || bk.city,
        rating: Number(rating),
        comment,
      });
      setReviews((prev) => [created, ...prev]);
      setBookings((prev) => prev.map((b) => (b.id === bk.id ? { ...b, reviewed: true } : b)));
      setComment('');
      setSelectedBooking('');
      toast.success('Review published', 'Thank you for rating your provider.');
    } catch (err) {
      toast.error('Review blocked', err.message);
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
        <h1 className="text-2xl font-display font-black text-ink">Verified Reviews</h1>
        <p className="text-sm text-ink-secondary">Reviews are unlocked strictly after completed bookings.</p>
      </div>

      {eligibleBookings.length > 0 && (
        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-4">Write a Review</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Completed Booking"
                value={selectedBooking}
                onChange={(e) => setSelectedBooking(e.target.value)}
                options={eligibleBookings.map((b) => ({ value: b.id, label: `${b.id} — ${b.providerName}` }))}
              />
              <Select
                label="Rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                options={[
                  { value: '5', label: '5 Stars — Excellent' },
                  { value: '4', label: '4 Stars — Good' },
                  { value: '3', label: '3 Stars — Average' },
                  { value: '2', label: '2 Stars — Below Average' },
                  { value: '1', label: '1 Star — Poor' },
                ]}
              />
            </div>
            <Textarea
              label="Your Experience"
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share punctuality, water quality, or workmanship feedback..."
            />
            <Button type="submit" leftIcon={<Star className="w-4 h-4" />}>Submit Verified Review</Button>
          </form>
        </Card>
      )}

      <div className="space-y-3">
        {reviews.map((rev) => (
          <Card key={rev.id}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <p className="text-sm font-bold text-ink">{rev.customerName}</p>
                <p className="text-xs text-ink-muted">{rev.city} · {rev.createdAt}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="success">Verified Transaction</Badge>
                <RatingStars rating={rev.rating} size="sm" showCount={false} />
              </div>
            </div>
            <p className="text-sm text-ink-secondary">{rev.comment}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
