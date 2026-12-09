import { useMemo, useRef, useState, useEffect } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CalendarClock,
  CheckSquare,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FileCheck2,
  FileSpreadsheet,
  FolderKanban,
  HelpCircle,
  Home,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Megaphone,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Percent,
  PlusCircle,
  Receipt,
  Scale,
  Search,
  ShieldAlert,
  Star,
  Sun,
  User,
  Users,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from '../components/feedback/ErrorBoundary';
import { Logo } from '../components/layout/Logo';
import { NotificationBell } from '../components/layout/NotificationBell';
import { EmergencyWaterModal } from '../components/marketplace/EmergencyWaterModal';
import { Avatar, Badge, Button, Drawer, verificationStatusVariant } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const ROLE_MENU_GROUPS = {
  customer: [
    {
      heading: 'Overview',
      items: [
        { to: '/customer', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/customer/requests/new', label: 'New Request', icon: PlusCircle },
      ],
    },
    {
      heading: 'Requests & Bookings',
      items: [
        { to: '/customer/requests', label: 'My Requests', icon: ClipboardList },
        { to: '/customer/bookings', label: 'Bookings', icon: CheckSquare },
        { to: '/customer/recurring', label: 'Recurring Services', icon: CalendarClock },
        { to: '/customer/addresses', label: 'Saved Addresses', icon: MapPin },
      ],
    },
    {
      heading: 'Billing & Account',
      items: [
        { to: '/customer/payments', label: 'Payments & Invoices', icon: Receipt },
        { to: '/customer/reviews', label: 'Reviews', icon: Star },
        { to: '/customer/disputes', label: 'Complaints & Disputes', icon: AlertTriangle },
        { to: '/customer/notifications', label: 'Notifications', icon: Bell },
        { to: '/customer/profile', label: 'Profile', icon: User },
        { to: '/customer/support', label: 'Support', icon: HelpCircle },
      ],
    },
  ],
  business: [
    {
      heading: 'Enterprise',
      items: [
        { to: '/business', label: 'Business Overview', icon: LayoutDashboard, end: true },
        { to: '/business/locations', label: 'Multiple Locations', icon: Building2 },
        { to: '/business/reports', label: 'Expense Reports', icon: FileSpreadsheet },
        { to: '/business/suppliers', label: 'Supplier Performance', icon: Award },
      ],
    },
    {
      heading: 'Procurement',
      items: [
        { to: '/business/requests/new', label: 'Bulk / New Request', icon: PlusCircle },
        { to: '/business/requests', label: 'Requests & Quotes', icon: ClipboardList },
        { to: '/business/bookings', label: 'Bookings & Tracker', icon: CheckSquare },
        { to: '/business/recurring', label: 'Recurring Contracts', icon: CalendarClock },
      ],
    },
    {
      heading: 'Billing & Support',
      items: [
        { to: '/business/payments', label: 'Invoices & Billing', icon: Receipt },
        { to: '/business/support', label: 'Enterprise Support', icon: HelpCircle },
      ],
    },
  ],
  provider: [
    {
      heading: 'Overview',
      items: [
        { to: '/provider', label: 'Provider Dashboard', icon: LayoutDashboard, end: true },
        { to: '/provider/enquiries', label: 'Enquiries Inbox', icon: Inbox },
        { to: '/provider/bookings', label: 'Bookings & Updates', icon: CheckSquare },
      ],
    },
    {
      heading: 'Services & Trust',
      items: [
        { to: '/provider/services', label: 'Services & Areas', icon: Wrench },
        { to: '/provider/verification', label: 'Docs & Verification', icon: FileCheck2 },
        { to: '/provider/reviews', label: 'Customer Reviews', icon: Star },
      ],
    },
    {
      heading: 'Finance & Growth',
      items: [
        { to: '/provider/earnings', label: 'Earnings & Settlements', icon: Wallet },
        { to: '/provider/subscription', label: 'Subscription Plan', icon: CreditCard },
        { to: '/provider/analytics', label: 'Business Analytics', icon: BarChart3 },
        { to: '/provider/profile', label: 'Business Profile', icon: Briefcase },
      ],
    },
  ],
  admin: [
    {
      heading: 'Overview',
      items: [
        { to: '/admin', label: 'Operations Overview', icon: LayoutDashboard, end: true },
        { to: '/admin/verification', label: 'Verification Queue', icon: FileCheck2 },
        { to: '/admin/bookings', label: 'Booking Monitor', icon: Activity },
      ],
    },
    {
      heading: 'Marketplace',
      items: [
        { to: '/admin/providers', label: 'Providers Directory', icon: Wrench },
        { to: '/admin/customers', label: 'Customers & Biz', icon: Users },
        { to: '/admin/categories', label: 'Service Categories', icon: FolderKanban },
        { to: '/admin/ads', label: 'Ads Manager', icon: Megaphone },
      ],
    },
    {
      heading: 'Finance & Trust',
      items: [
        { to: '/admin/commissions', label: 'Commission Config', icon: Percent },
        { to: '/admin/subscriptions', label: 'Subscriptions', icon: CreditCard },
        { to: '/admin/payments', label: 'Payments & Refunds', icon: Receipt },
        { to: '/admin/disputes', label: 'Disputes', icon: Scale },
        { to: '/admin/fraud', label: 'Fraud & Alerts', icon: ShieldAlert },
        { to: '/admin/audit-log', label: 'Audit Log', icon: ClipboardList },
      ],
    },
  ],
};

function resolvePageTitle(pathname, flatItems) {
  const exact = flatItems.find((m) => m.to === pathname);
  if (exact) return exact.label;
  const prefix = flatItems
    .filter((m) => !m.end && pathname.startsWith(m.to))
    .sort((a, b) => b.to.length - a.to.length)[0];
  if (prefix) return prefix.label;
  return 'Workspace';
}

export function DashboardLayout() {
  const { user, role, logout, dashboardPathForRole } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const groups = ROLE_MENU_GROUPS[role] || ROLE_MENU_GROUPS.customer;
  const flatItems = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const mobileQuick = flatItems.slice(0, 4);
  const pageTitle = useMemo(() => resolvePageTitle(location.pathname, flatItems), [location.pathname, flatItems]);

  useEffect(() => {
    const onOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return flatItems.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 5);
  }, [searchQuery, flatItems]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchMatches.length > 0) {
      navigate(searchMatches[0].to);
      setSearchQuery('');
    } else if (searchQuery.trim()) {
      navigate(`/providers?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    navigate('/login');
  };

  const profilePath =
    role === 'provider'
      ? '/provider/profile'
      : role === 'business'
      ? '/business/profile'
      : role === 'customer'
      ? '/customer/profile'
      : dashboardPathForRole(role);

  const SidebarContent = ({ onItemClick, isCollapsed = false }) => (
    <div className="flex flex-col h-full">
      {/* Brand header */}
      <div className={`h-[68px] border-b border-surface-border flex items-center shrink-0 ${isCollapsed ? 'justify-center px-2' : 'px-5'}`}>
        {!isCollapsed ? (
          <Logo to="/" />
        ) : (
          <Link to="/" aria-label="WaterLink Home">
            <div className="w-9 h-9 rounded-xl bg-navy-900 dark:bg-aqua-500 text-white dark:text-navy-950 font-display font-black text-sm flex items-center justify-center">
              WL
            </div>
          </Link>
        )}
      </div>

      {/* Grouped Navigation */}
      <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto py-4 px-3 space-y-5 scrollbar-thin">
        {groups.map((group) => (
          <div key={group.heading} className="space-y-1">
            {!isCollapsed && (
              <p className="px-4 mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {group.heading}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  title={isCollapsed ? item.label : undefined}
                  onClick={onItemClick}
                  className={({ isActive }) =>
                    `flex items-center ${isCollapsed ? 'justify-center px-3' : 'gap-3 px-4'} py-3 rounded-xl text-sm transition-all duration-fast ${
                      isActive
                        ? 'bg-aqua-50/90 dark:bg-aqua-950/50 text-navy-900 dark:text-aqua-200 font-semibold border-l-[3px] border-aqua-500 shadow-sm'
                        : 'text-ink-secondary hover:text-ink hover:bg-surface-muted/70 font-medium border-l-[3px] border-transparent'
                    }`
                  }
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom User / Plan Card + Actions */}
      <div className="p-3 border-t border-surface-border space-y-2 shrink-0 bg-surface-muted/30">
        {!isCollapsed && (
          <div className="p-3 rounded-xl bg-surface-card border border-surface-border space-y-2">
            <div className="flex items-center gap-2.5">
              <Avatar name={user?.name} initials={user?.avatarInitials} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-ink truncate">{user?.name}</p>
                <p className="text-[11px] text-ink-muted capitalize">{role} Account</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-surface-border">
              <span className="text-[11px] font-medium text-ink-secondary truncate">
                {user?.plan || 'Standard Access'}
              </span>
              {user?.verificationStatus && (
                <Badge variant={verificationStatusVariant(user.verificationStatus)}>
                  {user.verificationStatus}
                </Badge>
              )}
            </div>
          </div>
        )}
        <div className="space-y-1">
          <Link
            to="/"
            title={isCollapsed ? 'Public Marketplace' : undefined}
            onClick={onItemClick}
            className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3.5'} py-2.5 rounded-xl text-xs font-medium text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors`}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Public Marketplace</span>}
          </Link>
          <button
            type="button"
            title={isCollapsed ? 'Sign out' : undefined}
            onClick={handleLogout}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3.5'} py-2.5 rounded-xl text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Sign out / Switch Role</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface text-ink flex overflow-x-hidden">
      {/* Desktop Sidebar: 260px expanded, 72px collapsed */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-surface-border bg-surface-card sticky top-0 h-screen transition-all duration-normal ${
          collapsed ? 'w-[72px]' : 'w-[260px]'
        }`}
      >
        <SidebarContent isCollapsed={collapsed} />
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar: 68px tall */}
        <header className="sticky top-0 z-30 h-[68px] border-b border-surface-border bg-surface-card/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open dashboard menu"
              className="lg:hidden p-2 rounded-lg text-ink-secondary hover:bg-surface-muted shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors shrink-0"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
            <div className="min-w-0 flex items-center gap-2.5">
              <span className="font-display font-bold text-base sm:text-lg text-ink truncate">
                {pageTitle}
              </span>
              <Badge variant="aqua" className="hidden md:inline-flex capitalize">
                {role}
              </Badge>
            </div>
          </div>

          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="hidden md:block relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Jump to page or search…"
              aria-label="Search workspace"
              className="w-full h-10 pl-9 pr-3 rounded-xl border border-surface-border bg-surface-muted/50 text-xs text-ink placeholder:text-ink-muted focus:bg-surface-card focus:border-aqua-500 transition-colors"
            />
            {searchMatches.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-xl border border-surface-border bg-surface-card shadow-elevated z-50 py-1.5">
                {searchMatches.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.to}
                      type="button"
                      onClick={() => {
                        navigate(m.to);
                        setSearchQuery('');
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs text-ink hover:bg-surface-muted flex items-center gap-2.5"
                    >
                      <Icon className="w-3.5 h-3.5 text-aqua-500" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </form>

          {/* Right controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {(role === 'customer' || role === 'business') && (
              <Button
                size="sm"
                variant="amber"
                onClick={() => setEmergencyOpen(true)}
                leftIcon={<Zap className="w-3.5 h-3.5" />}
                className="hidden sm:inline-flex whitespace-nowrap"
              >
                Need Water Now
              </Button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <NotificationBell />

            {/* User Menu */}
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                aria-label="Open user menu"
                className="flex items-center gap-2 p-1 pr-2 rounded-xl hover:bg-surface-muted transition-colors"
              >
                <Avatar name={user?.name} initials={user?.avatarInitials} size="sm" />
                <span className="hidden xl:inline text-xs font-semibold text-ink max-w-[130px] truncate">
                  {user?.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-ink-muted hidden sm:inline" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-surface-card border border-surface-border shadow-elevated z-50 py-1.5 animate-fadeIn">
                  <div className="px-4 py-2.5 border-b border-surface-border">
                    <p className="text-xs font-bold text-ink truncate">{user?.name}</p>
                    <p className="text-[11px] text-ink-muted truncate">{user?.email}</p>
                  </div>
                  <Link
                    to={profilePath}
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-ink-secondary hover:text-ink hover:bg-surface-muted"
                  >
                    <User className="w-3.5 h-3.5" />
                    Profile &amp; Settings
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-ink-secondary hover:text-ink hover:bg-surface-muted"
                  >
                    <Home className="w-3.5 h-3.5" />
                    Public Marketplace
                  </Link>
                  <div className="my-1 border-t border-surface-border" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace: 24px mobile, 36px desktop */}
        <main className="flex-1 p-6 lg:p-9 pb-24 lg:pb-10 max-w-7xl w-full mx-auto min-w-0">
          <ErrorBoundary title="Dashboard section error">
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>

      {/* Mobile Drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Workspace Menu">
        <SidebarContent onItemClick={() => setDrawerOpen(false)} />
      </Drawer>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-surface-border bg-surface-card/95 backdrop-blur-md grid grid-cols-4 h-16"
      >
        {mobileQuick.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-medium px-1 ${
                  isActive ? 'text-aqua-600 dark:text-aqua-300' : 'text-ink-muted'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-full">{item.label.split(' ')[0]}</span>
            </NavLink>
          );
        })}
      </nav>

      <EmergencyWaterModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </div>
  );
}
