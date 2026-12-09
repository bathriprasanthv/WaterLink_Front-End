import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  CheckSquare,
  ClipboardList,
  FileText,
  MapPin,
  PlusCircle,
  Receipt,
  Repeat,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { bookingService } from '../../services/bookingService';
import { formatINR } from '../../utils/formatters';
import { EmergencyWaterModal } from '../../components/marketplace/EmergencyWaterModal';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { getServiceFallbackImage, getServiceImage } from '../../data/serviceImages';
import { ServiceCard } from '../../components/marketplace/ServiceCard';
import {
  Badge,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  ErrorState,
  MediaImage,
  Skeleton,
  StatCard,
  Table,
  bookingStatusVariant,
} from '../../components/ui';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const loadData = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      requestService.getRequests({ customerId: user?.id }),
      bookingService.getBookings({ customerId: user?.id }),
    ])
      .then(([reqs, bks]) => {
        setRequests(reqs);
        setBookings(bks);
      })
      .catch((err) => setError(err?.message || 'Failed to load dashboard data.'))
      .finally(() => setLoading(false));
  }, [user?.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-card" />
          ))}
        </div>
        <CardSkeleton count={2} />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadData} />;
  }

  const activeRequests = requests.filter((r) => r.status !== 'Booked' && r.status !== 'Cancelled');
  const quotesReceivedCount = requests.filter((r) => r.status === 'Quotes Received').length;
  const upcomingBookings = bookings.filter((b) => !['Closed', 'Cancelled'].includes(b.status));
  const totalSpent = bookings.reduce((sum, b) => sum + Number(b.amount || 0), 0);

  const requestColumns = [
    {
      key: 'id',
      header: 'Request ID',
      render: (r) => <span className="font-mono text-xs font-semibold text-ink">{r.id}</span>,
    },
    {
      key: 'serviceName',
      header: 'Service',
      render: (r) => (
        <div>
          <p className="font-medium text-ink">{r.serviceName}</p>
          <p className="text-xs text-ink-muted">{r.categoryName}</p>
        </div>
      ),
    },
    { key: 'city', header: 'City' },
    { key: 'preferredDate', header: 'Preferred Date' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <Badge variant={r.status === 'Quotes Received' ? 'aqua' : r.status === 'Booked' ? 'success' : 'neutral'}>
          {r.status}
        </Badge>
      ),
    },
    {
      key: 'action',
      header: '',
      render: (r) => (
        <Link
          to={`/customer/requests/${r.id}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline inline-flex items-center gap-1"
        >
          View <ArrowRight className="w-3 h-3" />
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <h1 className="text-[28px] sm:text-[32px] leading-tight font-display font-black text-ink">
            Welcome, {user?.name}
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Manage water service requests, compare transparent quotes, and track active deliveries.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="amber"
            onClick={() => setEmergencyOpen(true)}
            leftIcon={<Zap className="w-4 h-4" />}
          >
            Need Water Now
          </Button>
          <Link to="/customer/requests/new">
            <Button variant="primary" leftIcon={<PlusCircle className="w-4 h-4" />}>
              New Service Request
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Active Requests"
          value={activeRequests.length}
          hint={`${requests.length} total submitted`}
          icon={ClipboardList}
          accent="aqua"
        />
        <StatCard
          label="Quotes Received"
          value={quotesReceivedCount}
          hint="Ready for comparison"
          icon={FileText}
          accent="navy"
        />
        <StatCard
          label="Upcoming Bookings"
          value={upcomingBookings.length}
          hint={`${bookings.length} total bookings`}
          icon={CheckSquare}
          accent="emerald"
        />
        <StatCard
          label="Total Spend"
          value={formatINR(totalSpent)}
          hint="Verified escrow & settled"
          icon={Receipt}
          accent="amber"
        />
      </div>

      {/* Emergency Banner + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-gradient-to-br from-navy-900 to-navy-800 dark:from-navy-900 dark:to-navy-950 text-white border-navy-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <Badge variant="sponsored">Priority Dispatch</Badge>
              <h2 className="text-lg sm:text-xl font-display font-bold text-white">
                Out of water or urgent tanker needed?
              </h2>
              <p className="text-xs sm:text-sm text-navy-200 max-w-xl">
                Dispatch an emergency potable or utility tanker request to verified nearby operators with upfront potability classification.
              </p>
            </div>
            <Button
              variant="amber"
              size="md"
              onClick={() => setEmergencyOpen(true)}
              leftIcon={<Zap className="w-4 h-4" />}
              className="shrink-0"
            >
              Need Water Now
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-display font-bold text-ink mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-2.5">
            <Link to="/customer/requests/new">
              <Button variant="secondary" size="sm" fullWidth leftIcon={<PlusCircle className="w-3.5 h-3.5" />}>
                New Request
              </Button>
            </Link>
            <Link to="/customer/recurring">
              <Button variant="secondary" size="sm" fullWidth leftIcon={<Repeat className="w-3.5 h-3.5" />}>
                Recurring
              </Button>
            </Link>
            <Link to="/customer/addresses">
              <Button variant="secondary" size="sm" fullWidth leftIcon={<MapPin className="w-3.5 h-3.5" />}>
                Addresses
              </Button>
            </Link>
            <Link to="/customer/payments">
              <Button variant="secondary" size="sm" fullWidth leftIcon={<Receipt className="w-3.5 h-3.5" />}>
                Invoices
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Quick Service Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-bold text-ink">Book by Service Category</h2>
          <Link to="/services" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            All 11 Categories →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {SERVICE_CATEGORIES.slice(0, 6).map((cat) => (
            <ServiceCard
              key={cat.id}
              category={cat}
              variant="compact"
              linkTo={`/customer/requests/new?category=${cat.id}`}
            />
          ))}
        </div>
      </div>

      {/* Recent Requests Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-bold text-ink">Recent Requests</h2>
          <Link to="/customer/requests" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            View All Requests →
          </Link>
        </div>
        {requests.length === 0 ? (
          <EmptyState
            title="No service requests yet"
            description="Submit your first water tanker, borewell, RO, or plumbing request to receive transparent quotes."
            actionLabel="Create Request"
            onAction={() => navigate('/customer/requests/new')}
          />
        ) : (
          <Table
            columns={requestColumns}
            data={requests.slice(0, 5)}
            onRowClick={(r) => navigate(`/customer/requests/${r.id}`)}
          />
        )}
      </div>

      {/* Upcoming Bookings */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-aqua-500" />
            <h2 className="text-lg font-display font-bold text-ink">Upcoming & Active Bookings</h2>
          </div>
          <Link to="/customer/bookings" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            View All Bookings →
          </Link>
        </div>
        {upcomingBookings.length === 0 ? (
          <EmptyState
            title="No upcoming bookings"
            description="Accept a quotation from one of your open requests to schedule a service."
            actionLabel="Browse Requests"
            onAction={() => navigate('/customer/requests')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {upcomingBookings.slice(0, 4).map((bk) => (
              <Link
                key={bk.id}
                to={`/customer/bookings/${bk.id}`}
                className="p-4 rounded-card border border-surface-border hover:border-aqua-400 hover:bg-surface-muted/40 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink truncate">{bk.serviceTitle}</p>
                  <Badge variant={bookingStatusVariant(bk.status)}>{bk.status}</Badge>
                </div>
                <p className="text-xs text-ink-secondary mt-1">
                  {bk.providerName} · {bk.scheduledDate}
                </p>
                <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-surface-border">
                  <span className="text-ink-muted font-mono">{bk.id}</span>
                  <span className="font-semibold text-ink inline-flex items-center gap-1">
                    {formatINR(bk.amount)} <ArrowRight className="w-3 h-3 text-aqua-500" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>

      <EmergencyWaterModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </div>
  );
}
