import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  Building2,
  CalendarClock,
  FileSpreadsheet,
  MapPin,
  PlusCircle,
  Receipt,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { accountService } from '../../services/accountService';
import { bookingService } from '../../services/bookingService';
import { formatINR } from '../../utils/formatters';
import {
  Badge,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  ErrorState,
  RatingStars,
  Skeleton,
  StatCard,
  Table,
} from '../../components/ui';

export default function BusinessDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [locations, setLocations] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      accountService.getBusinessAnalytics(),
      accountService.getAddresses(user?.id),
      bookingService.getRecurringSchedules(user?.id),
      accountService.getInvoicesAndPayments({ customerId: user?.id }),
    ])
      .then(([an, locs, recs, invs]) => {
        setAnalytics(an);
        setLocations(locs);
        setRecurring(recs);
        setInvoices(invs);
      })
      .catch((err) => setError(err?.message || 'Unable to load business dashboard.'))
      .finally(() => setLoading(false));
  }, [user?.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-80" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-card" />
          ))}
        </div>
        <CardSkeleton count={2} />
      </div>
    );
  }

  if (error || !analytics) {
    return <ErrorState message={error || 'Analytics unavailable.'} onRetry={loadData} />;
  }

  const latest = analytics.monthlySpend[analytics.monthlySpend.length - 1];
  const latestTotal = (latest?.tankers || 0) + (latest?.maintenance || 0) + (latest?.testing || 0);

  const supplierColumns = [
    {
      key: 'providerName',
      header: 'Supplier',
      render: (s) => (
        <div>
          <p className="font-semibold text-ink">{s.providerName}</p>
          <p className="text-xs text-ink-muted">{s.category}</p>
        </div>
      ),
    },
    { key: 'jobs', header: 'Jobs' },
    {
      key: 'onTimeRate',
      header: 'On-Time SLA',
      render: (s) => <Badge variant={s.onTimeRate >= 98 ? 'success' : 'aqua'}>{s.onTimeRate}%</Badge>,
    },
    {
      key: 'avgRating',
      header: 'Rating',
      render: (s) => <RatingStars rating={s.avgRating} size="sm" />,
    },
    {
      key: 'totalSpend',
      header: 'Spend',
      render: (s) => <span className="font-semibold text-ink">{formatINR(s.totalSpend)}</span>,
    },
  ];

  const invoiceColumns = [
    {
      key: 'invoiceId',
      header: 'Invoice',
      render: (i) => <span className="font-mono text-xs font-semibold text-ink">{i.invoiceId}</span>,
    },
    { key: 'serviceTitle', header: 'Service' },
    { key: 'providerName', header: 'Vendor' },
    {
      key: 'grossAmount',
      header: 'Amount',
      render: (i) => <span className="font-semibold">{formatINR(i.grossAmount)}</span>,
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      render: (i) => (
        <Badge variant={i.paymentStatus === 'Settled' ? 'success' : 'aqua'}>{i.paymentStatus}</Badge>
      ),
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <h1 className="text-[28px] sm:text-[32px] leading-tight font-display font-black text-ink">
            {user?.name} — Enterprise Overview
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Multi-location water procurement, supplier SLAs, maintenance contracts, and monthly spend.
          </p>
        </div>
        <Link to="/business/requests/new">
          <Button leftIcon={<PlusCircle className="w-4 h-4" />}>New Bulk Request</Button>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="This Month Spend"
          value={formatINR(latestTotal)}
          hint="Tankers, STP & testing"
          icon={FileSpreadsheet}
          accent="aqua"
        />
        <StatCard
          label="Active Suppliers"
          value={analytics.supplierScorecard.length}
          hint="Verified enterprise vendors"
          icon={Award}
          accent="navy"
        />
        <StatCard
          label="Managed Locations"
          value={locations.length}
          hint="Apartments, IT park & units"
          icon={Building2}
          accent="emerald"
        />
        <StatCard
          label="Avg On-Time SLA"
          value="98.3%"
          hint="Across all scheduled deliveries"
          icon={TrendingUp}
          accent="amber"
        />
      </div>

      {/* Monthly Water Spend Chart */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-display font-bold text-ink">Monthly Water Spend Breakdown</h2>
            <p className="text-xs text-ink-secondary">Tanker supply, STP/ETP maintenance, and lab testing across facilities.</p>
          </div>
          <Link to="/business/reports" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            Detailed Expense Reports →
          </Link>
        </div>
        <div className="h-72 sm:h-80 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.monthlySpend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="month" fontSize={12} tick={{ fill: '#94a3b8' }} />
              <YAxis fontSize={12} tick={{ fill: '#94a3b8' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip
                formatter={(value) => formatINR(value)}
                contentStyle={{ borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="tankers" name="Tanker Supply" stackId="a" fill="#0a2540" radius={[0, 0, 0, 0]} />
              <Bar dataKey="maintenance" name="STP / Maintenance" stackId="a" fill="#0ea5a4" radius={[0, 0, 0, 0]} />
              <Bar dataKey="testing" name="Lab Testing" stackId="a" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Supplier Performance */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-bold text-ink">Suppliers & Provider Performance</h2>
          <Link to="/business/suppliers" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            Full Scorecard →
          </Link>
        </div>
        <Table
          columns={supplierColumns}
          data={analytics.supplierScorecard}
          keyField="providerName"
          onRowClick={() => navigate('/business/suppliers')}
        />
      </div>

      {/* Maintenance Schedule + Locations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Maintenance & Recurring Schedule</h2>
            </div>
            <Link to="/business/recurring" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Manage Contracts →
            </Link>
          </div>
          {recurring.length === 0 ? (
            <EmptyState
              title="No recurring schedules"
              description="Set up automated tanker refills or quarterly STP maintenance."
              actionLabel="Add Schedule"
              onAction={() => navigate('/business/recurring')}
            />
          ) : (
            <div className="space-y-3">
              {recurring.map((rec) => (
                <div key={rec.id} className="p-3.5 rounded-card border border-surface-border flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{rec.serviceTitle}</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {rec.providerName} · {rec.frequency} · Next: {rec.nextDate}
                    </p>
                  </div>
                  <Badge variant={rec.status === 'Active' ? 'success' : 'neutral'}>{rec.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Managed Locations</h2>
            </div>
            <Link to="/business/locations" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Manage Locations →
            </Link>
          </div>
          {locations.length === 0 ? (
            <EmptyState
              title="No locations added"
              description="Add your apartments, plants, or offices for quick bulk ordering."
              actionLabel="Add Location"
              onAction={() => navigate('/business/locations')}
            />
          ) : (
            <div className="space-y-3">
              {locations.map((loc) => (
                <div key={loc.id} className="p-3.5 rounded-card border border-surface-border flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{loc.label}</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {loc.addressLine}, {loc.city} - {loc.pincode}
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1">{loc.tankCapacity}</p>
                  </div>
                  {loc.isDefault && <Badge variant="aqua">Primary</Badge>}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Invoices */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-aqua-500" />
            <h2 className="text-lg font-display font-bold text-ink">Recent Invoices</h2>
          </div>
          <Link to="/business/payments" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            All Invoices →
          </Link>
        </div>
        <Table
          columns={invoiceColumns}
          data={invoices.slice(0, 5)}
          keyField="invoiceId"
          onRowClick={() => navigate('/business/payments')}
          emptyText="No invoices generated yet."
        />
      </div>
    </div>
  );
}
