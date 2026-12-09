import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Scale,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { adminService } from '../../services/adminService';
import { accountService } from '../../services/accountService';
import { formatINR } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import {
  Badge,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  ErrorState,
  Skeleton,
  StatCard,
  verificationStatusVariant,
} from '../../components/ui';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState(null);
  const [providers, setProviders] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [fraudAlerts, setFraudAlerts] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      adminService.getAdminDashboardStats(),
      adminService.getAllProvidersForAdmin(),
      accountService.getDisputes(),
      adminService.getFraudAlerts(),
      adminService.getAuditLogs(),
    ])
      .then(([st, provs, disps, fraud, logs]) => {
        setStats(st);
        setProviders(provs);
        setDisputes(disps);
        setFraudAlerts(fraud);
        setAuditLogs(logs);
      })
      .catch((err) => setError(err?.message || 'Unable to load admin operations data.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleQuickApprove = async (provider) => {
    try {
      await adminService.updateVerificationStatus(provider.id, 'Verified', 'Quick verified from Admin Overview');
      toast.success('Provider Verified', `${provider.name} is now marked Verified.`);
      loadData();
    } catch (err) {
      toast.error('Action failed', err.message);
    }
  };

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

  if (error || !stats) {
    return <ErrorState message={error || 'Admin stats unavailable.'} onRetry={loadData} />;
  }

  const pendingQueue = providers.filter((p) => p.verificationStatus === 'Pending');

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1">
        <div>
          <h1 className="text-[28px] sm:text-[32px] leading-tight font-display font-black text-ink">Admin Operations</h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Platform GMV, merit-based verifications, disputes, fraud monitoring, and audit trail.
          </p>
        </div>
        <Link to="/admin/verification">
          <Button leftIcon={<FileCheck2 className="w-4 h-4" />} size="md">
            Verification Queue ({stats.pendingVerifications})
          </Button>
        </Link>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Platform GMV"
          value={formatINR(stats.gmv)}
          hint={`${stats.totalBookings} total bookings`}
          icon={Wallet}
          accent="aqua"
        />
        <StatCard
          label="Commission Earned"
          value={formatINR(stats.commissionEarned)}
          hint="Transparent category rates"
          icon={Activity}
          accent="emerald"
        />
        <StatCard
          label="Pending Verifications"
          value={stats.pendingVerifications}
          hint={`${stats.totalProviders} total providers`}
          icon={FileCheck2}
          accent="amber"
        />
        <StatCard
          label="Disputes & Fraud"
          value={stats.openDisputes + stats.fraudAlerts}
          hint={`${stats.openDisputes} disputes · ${stats.fraudAlerts} alerts`}
          icon={ShieldAlert}
          accent="navy"
        />
      </div>

      {/* Revenue & Bookings Chart */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-aqua-500" />
            <h2 className="text-lg font-display font-bold text-ink">Bookings by Service Category</h2>
          </div>
          <Link to="/admin/bookings" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
            Open Booking Monitor →
          </Link>
        </div>
        <div className="h-72 sm:h-80 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.categoryChart} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="name" fontSize={12} tick={{ fill: '#94a3b8' }} />
              <YAxis fontSize={12} tick={{ fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="bookings" name="Bookings" fill="#0ea5a4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Verification Queue & Fraud Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Verification Queue</h2>
            </div>
            <Link to="/admin/verification" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Review All →
            </Link>
          </div>
          {pendingQueue.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title="Queue is clear"
              description="All submitted provider documents have been reviewed."
            />
          ) : (
            <div className="space-y-3">
              {pendingQueue.slice(0, 4).map((prov) => (
                <div
                  key={prov.id}
                  className="p-3.5 rounded-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink truncate">{prov.name}</p>
                      <Badge variant={verificationStatusVariant(prov.verificationStatus)}>
                        {prov.verificationStatus}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {prov.city} · {prov.providerType}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button size="xs" variant="outline" onClick={() => navigate('/admin/verification')}>
                      Inspect
                    </Button>
                    <Button size="xs" variant="primary" onClick={() => handleQuickApprove(prov)}>
                      Approve
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              <h2 className="text-base font-display font-bold text-ink">Fraud & Compliance Alerts</h2>
            </div>
            <Link to="/admin/fraud" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              View All →
            </Link>
          </div>
          {fraudAlerts.length === 0 ? (
            <EmptyState title="No active fraud alerts" description="Automated anomaly checks are clean." />
          ) : (
            <div className="space-y-3">
              {fraudAlerts.slice(0, 4).map((alert) => (
                <div
                  key={alert.id}
                  className="p-3.5 rounded-card border border-surface-border flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-ink">{alert.title || alert.type}</p>
                      <Badge variant={alert.severity === 'High' ? 'danger' : 'warning'}>
                        {alert.severity || alert.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-secondary mt-1">{alert.description || alert.entity}</p>
                  </div>
                  <Link to="/admin/fraud" className="shrink-0">
                    <Button size="xs" variant="ghost">Review</Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Disputes & Recent Audit Entries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Active Disputes</h2>
            </div>
            <Link to="/admin/disputes" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Mediation Desk →
            </Link>
          </div>
          {disputes.length === 0 ? (
            <EmptyState title="No open disputes" description="All customer and provider bookings are running smoothly." />
          ) : (
            <div className="space-y-3">
              {disputes.slice(0, 4).map((d) => (
                <div key={d.id} className="p-3.5 rounded-card border border-surface-border flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{d.reason || d.subject}</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {d.bookingId} · {d.raisedBy}
                    </p>
                  </div>
                  <Badge variant={d.status?.startsWith('Resolved') ? 'success' : 'warning'}>
                    {d.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-aqua-500" />
              <h2 className="text-base font-display font-bold text-ink">Recent Audit Entries</h2>
            </div>
            <Link to="/admin/audit-log" className="text-xs font-semibold text-aqua-600 dark:text-aqua-400 hover:underline">
              Full Log →
            </Link>
          </div>
          {auditLogs.length === 0 ? (
            <EmptyState title="No audit entries yet" description="Admin actions are recorded automatically." />
          ) : (
            <div className="space-y-2.5">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="p-3 rounded-card border border-surface-border flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink truncate">{log.action}</p>
                    <p className="text-ink-secondary truncate">{log.target} · by {log.actor}</p>
                  </div>
                  <span className="text-ink-muted shrink-0 font-mono">{log.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
