import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { KeyRound, LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { authService } from '../../services/authService';
import { Badge, Button, Card, Input, MediaImage } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';

const ROLE_COLORS = {
  customer: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
  business: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800',
  provider: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
  admin:    'bg-red-50   dark:bg-red-950/30   border-red-200   dark:border-red-800',
};
const BADGE_VARIANTS = {
  customer: 'info',
  business: 'neutral',
  provider: 'success',
  admin:    'danger',
};

export default function LoginPage() {
  const { login, logout, user, role, dashboardPathForRole, authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [demoAccounts, setDemoAccounts] = useState([]);

  useEffect(() => {
    authService.getDemoAccounts().then(setDemoAccounts).catch(() => {});
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const u = await login({ email, password });
      toast.success('Welcome back', `Signed in as ${u.name}`);
      const next = location.state?.from?.pathname || dashboardPathForRole(u.role);
      navigate(next, { replace: true });
    } catch (err) {
      toast.error('Login failed', err.message);
    }
  };

  const handleQuickDemo = async (acc) => {
    try {
      const u = await login({ email: acc.email, password: 'demo1234', roleHint: acc.role });
      toast.success('Demo session active', `Signed in as ${u.name} (${u.role})`);
      navigate(dashboardPathForRole(u.role), { replace: true });
    } catch (err) {
      toast.error('Demo login failed', err.message);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.info('Signed out', 'Choose a demo account below to switch roles.');
  };

  return (
    <div className="space-y-6">
      {/* Already logged in banner */}
      {user && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">
              Currently signed in as{' '}
              <span className="capitalize font-bold">{role}</span>: {user.name}
            </p>
            <p className="text-xs text-ink-secondary mt-0.5">
              Sign out first to switch to a different role (e.g. Admin).
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={handleLogout}
            leftIcon={<LogOut className="w-4 h-4" />}
          >
            Sign Out
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Login form */}
        <Card className="p-6 sm:p-8">
          <div className="mb-6">
            <Badge variant="aqua" className="mb-3">WaterLink Account</Badge>
            <h1 className="text-2xl font-display font-black text-ink">Sign in to WaterLink</h1>
            <p className="text-sm text-ink-secondary mt-1">
              Access your customer, business, provider, or admin workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@waterlink.demo"
            />
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter at least 4 characters"
            />
            <div className="flex items-center justify-between text-xs">
              <Link to="/forgot-password" className="text-aqua-600 dark:text-aqua-400 font-medium hover:underline">
                Forgot password?
              </Link>
              <Link to="/register" className="text-ink-secondary hover:text-ink">
                New user? Register
              </Link>
            </div>
            <Button type="submit" fullWidth loading={authLoading} leftIcon={<LogIn className="w-4 h-4" />} size="md">
              Sign In
            </Button>
          </form>
        </Card>

        {/* Demo accounts */}
        <Card padding="none" className="overflow-hidden border-aqua-200 dark:border-aqua-800/60">
          <div className="relative h-32 bg-navy-950 overflow-hidden">
            <MediaImage
              src={SITE_IMAGES.loginPanel}
              fallbackSrc={SITE_IMAGES.placeholder}
              alt="WaterLink verified service operations"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-aqua-400" />
                <h2 className="text-lg font-display font-bold text-white">One-Click Demo Accounts</h2>
              </div>
              <p className="text-xs text-navy-200 mt-0.5">
                Explore every role-guarded dashboard instantly. Click <strong>Enter</strong> to log in.
              </p>
            </div>
          </div>
          <div className="p-6 sm:p-8">

          <div className="space-y-3">
            {demoAccounts.map((acc) => (
              <div
                key={acc.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${ROLE_COLORS[acc.role] || 'bg-surface-muted border-surface-border'}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-sm font-bold text-ink">{acc.name}</p>
                    <Badge variant={BADGE_VARIANTS[acc.role] || 'neutral'} className="capitalize">
                      {acc.role}
                    </Badge>
                    {acc.role === 'admin' && (
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/40 px-1.5 py-0.5 rounded">
                        Full Access
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-ink-muted truncate">{acc.email}</p>
                </div>
                <Button
                  size="sm"
                  variant={acc.role === 'admin' ? 'primary' : 'outline'}
                  onClick={() => handleQuickDemo(acc)}
                  disabled={authLoading}
                  className="shrink-0"
                >
                  Enter
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-aqua-500" />
              Want to list your water business?
            </span>
            <Link to="/register/provider" className="text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
              Provider Onboarding →
            </Link>
          </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
