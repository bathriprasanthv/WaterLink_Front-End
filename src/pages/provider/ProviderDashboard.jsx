import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  CheckSquare,
  CreditCard,
  Inbox,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { accountService } from '../../services/accountService';
import { bookingService } from '../../services/bookingService';
import { requestService } from '../../services/requestService';
import { COMPLIANCE_NOTICES } from '../../utils/constants';
import { formatINR } from '../../utils/formatters';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';
import {
  Badge,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  ErrorState,
  Skeleton,
  StatCard,
  bookingStatusVariant,
  verificationStatusVariant,
} from '../../components/ui';

export default function ProviderDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      requestService.getEnquiriesForProvider({
        providerId: user?.providerId,
        categoryIds: user?.categoryIds || [],
      }),
      bookingService.getBookings({ providerId: user?.providerId }),
      accountService.getProviderAnalytics(),
    ])
      .then(([enqs, bks, an]) => {
        setEnquiries(enqs);
        setBookings(bks);
        setAnalytics(an);
      })
      .catch((err) => setError(err?.message || 'Unable to load provider dashboard.'))
      .finally(() => setLoading(false));
  }, [user?.providerId, user?.categoryIds]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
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

  const grossEarnings = bookings.reduce((s, b) => s + Number(b.amount || 0), 0);
  const completedJobs = bookings.filter((b) => ['Service completed', 'Closed'].includes(b.status)).length;
  const acceptedBookings = bookings.filter((b) => !['Cancelled'].includes(b.status)).length;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
            <h1 className="text-[28px] sm:text-[32px] leading-tight font-display font-black text-ink">{user?.name}</h1>
            <Badge variant={verificationStatusVariant(user?.verificationStatus)}>
              {user?.verificationStatus || 'Pending'}
            </Badge>
          </div>
          <p className="text-sm text-ink-secondary">
            Respond to customer enquiries, submit transparent quotations, and track your settlements.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/provider/enquiries">
            <Button variant="primary" leftIcon={<Inbox className="w-4 h-4" />}>
              Enquiries Inbox ({enquiries.length})
            </Button>
          </Link>
        </div>
      </div>

      {/* Verification Status Banner (Never Purchasable) */}
      <ComplianceBanner
        variant={user?.verificationStatus === 'Verified' ? 'info' : 'warning'}
        title={`Verification Status: ${user?.verificationStatus || 'Pending'} — Merit-Based Review`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>{COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}</span>
          <Link
            to="/provider/verification"
            className="text-xs font-semibold text-aqua-700 dark:text-aqua-300 hover:underline shrink-0"
          >
            Manage Documents →
          </Link>
        </div>
      </ComplianceBanner>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="New Enquiries"
          value={enquiries.length}
          hint={`${enquiries.filter((e) => !e.myQuote).length} awaiting quote`}
          icon={Inbox}
          accent="aqua"
        />
        <StatCard
          label="Accepted Bookings"
          value={acceptedBookings}
          hint="Active & scheduled"
          icon={CheckSquare}
          accent="navy"
        />
        <StatCard
          label="Completed Jobs"
          value={completedJobs}
          hint="Verified completions"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          label="Gross Earnings"
          value={formatINR(grossEarnings)}
          hint="Before platform commission"
          icon={Wallet}
          accent="amber"
        />
      </div>

      {/* Earnings Chart + Subscription Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Monthly Earnings (Gross vs Net)</h2>
            </div>
            <Link to="/provider/earnings" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Full Ledger →
            </Link>
          </div>
          <div className="h-72 sm:h-80 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.monthlyRevenue || []}>
                <defs>
                  <linearGradient id="provGross" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5a4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5a4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="month" fontSize={12} tick={{ fill: '#94a3b8' }} />
                <YAxis fontSize={12} tick={{ fill: '#94a3b8' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                <Tooltip
                  formatter={(value) => formatINR(value)}
                  contentStyle={{ borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="gross" name="Gross Volume" stroke="#0ea5a4" fillOpacity={1} fill="url(#provGross)" strokeWidth={2} />
                <Area type="monotone" dataKey="net" name="Net Settlement" stroke="#0a2540" fillOpacity={0} strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge variant="aqua">Active Plan</Badge>
              <CreditCard className="w-5 h-5 text-aqua-500" />
            </div>
            <h2 className="text-lg font-display font-bold text-ink">
              {user?.plan || 'Business Plan (₹1,499/mo)'}
            </h2>
            <p className="text-xs text-ink-secondary mt-1.5 leading-relaxed">
              Includes priority lead alerts, analytics dashboard, and lower platform commission tiers. Subscriptions never affect your verification status.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Verified Badge earned via document review</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-aqua-500 shrink-0" />
                <span>Featured in {user?.city || 'Namakkal'} cluster searches</span>
              </li>
            </ul>
          </div>
          <div className="pt-5 mt-5 border-t border-surface-border">
            <Link to="/provider/subscription">
              <Button variant="outline" size="sm" fullWidth>
                Manage Subscription Plan
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Enquiries List & Active Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-bold text-ink">Incoming Enquiries</h2>
            <Link to="/provider/enquiries" className="text-xs text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
              All Enquiries →
            </Link>
          </div>
          {enquiries.length === 0 ? (
            <EmptyState
              title="No enquiries right now"
              description="New customer requests matching your service categories will appear here."
              actionLabel="Update Service Areas"
              onAction={() => navigate('/provider/services')}
            />
          ) : (
            <div className="space-y-3">
              {enquiries.slice(0, 4).map((enq) => (
                <div
                  key={enq.id}
                  className="p-3.5 rounded-card border border-surface-border flex items-center justify-between gap-3 hover:border-aqua-400 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{enq.serviceName}</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {enq.city} · {enq.preferredDate}
                    </p>
                  </div>
                  <Link to={`/provider/enquiries/${enq.id}/quote`} className="shrink-0">
                    <Button size="xs" variant={enq.myQuote ? 'outline' : 'primary'}>
                      {enq.myQuote ? 'Quoted' : 'Send Quote'}
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-bold text-ink">Active Bookings</h2>
            <Link to="/provider/bookings" className="text-xs text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
              Manage All →
            </Link>
          </div>
          {bookings.length === 0 ? (
            <EmptyState
              title="No active bookings"
              description="Once a customer accepts your quotation, the booking will appear here."
            />
          ) : (
            <div className="space-y-3">
              {bookings.slice(0, 4).map((bk) => (
                <div
                  key={bk.id}
                  className="p-3.5 rounded-card border border-surface-border flex items-center justify-between gap-3 hover:border-aqua-400 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink truncate">{bk.serviceTitle}</p>
                      <Badge variant={bookingStatusVariant(bk.status)}>{bk.status}</Badge>
                    </div>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {bk.customerName} · {formatINR(bk.amount)}
                    </p>
                  </div>
                  <Link to="/provider/bookings" className="shrink-0">
                    <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      Update
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
