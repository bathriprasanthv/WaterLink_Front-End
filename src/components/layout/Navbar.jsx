import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  FileText,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Receipt,
  Sun,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getNavConfigForRole } from '../../config/navLinks';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Avatar, Button, Drawer } from '../ui';
import { Logo } from './Logo';
import { NotificationBell } from './NotificationBell';

// ─── Icon map for user menu items ────────────────────────────────────────────
function menuIcon(label) {
  if (/dashboard/i.test(label))   return <LayoutDashboard className="w-4 h-4 text-aqua-500 shrink-0" />;
  if (/profile|business profile/i.test(label)) return <User className="w-4 h-4 text-ink-muted shrink-0" />;
  if (/address|location/i.test(label)) return <MapPin className="w-4 h-4 text-ink-muted shrink-0" />;
  if (/payment|wallet/i.test(label))   return <Wallet className="w-4 h-4 text-ink-muted shrink-0" />;
  if (/report|expense/i.test(label))   return <Receipt className="w-4 h-4 text-ink-muted shrink-0" />;
  if (/document|verif|audit/i.test(label)) return <FileText className="w-4 h-4 text-ink-muted shrink-0" />;
  return <User className="w-4 h-4 text-ink-muted shrink-0" />;
}

// ─── Role display label ───────────────────────────────────────────────────────
const ROLE_LABEL = {
  customer: 'Customer',
  business: 'Business',
  provider: 'Provider',
  admin:    'Admin',
};

export function Navbar() {
  const { user, role, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme }                 = useTheme();
  const navigate                                = useNavigate();
  const [mobileOpen, setMobileOpen]             = useState(false);
  const [menuOpen,   setMenuOpen]               = useState(false);
  const menuRef                                 = useRef(null);
  const menuButtonRef                           = useRef(null);

  const { effectiveRole, links, cta, userMenu } = useMemo(
    () => getNavConfigForRole(role, isAuthenticated),
    [role, isAuthenticated],
  );

  // ── Close user-menu on outside click + Escape ─────────────────────────────
  useEffect(() => {
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // ── Keyboard: arrow keys inside user menu ────────────────────────────────
  const handleMenuKeyDown = useCallback((e) => {
    if (!menuOpen) return;
    const items = menuRef.current?.querySelectorAll('[role="menuitem"]');
    if (!items || !items.length) return;
    const focused = document.activeElement;
    const idx     = Array.from(items).indexOf(focused);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      (items[idx + 1] || items[0]).focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      (items[idx - 1] || items[items.length - 1]).focus();
    } else if (e.key === 'Tab') {
      setMenuOpen(false);
    }
  }, [menuOpen]);

  const handleLogout = async () => {
    setMenuOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════ *
       *  STICKY HEADER                                                       *
       * ════════════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-40 border-b border-surface-border bg-surface-card/95 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">

          {/* ── LEFT: Logo + primary nav ──────────────────────────────────── */}
          <div className="flex items-center gap-3 xl:gap-5 min-w-0 shrink-0">
            <Logo />

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0"
            >
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-2 rounded-lg text-[12.5px] xl:text-[13.5px] font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-offset-1 ${
                      isActive
                        ? 'text-aqua-600 dark:text-aqua-300 bg-aqua-50 dark:bg-aqua-950/50 font-semibold'
                        : 'text-ink-secondary hover:text-ink hover:bg-surface-muted'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* ── RIGHT: CTA · Bell · Theme · User menu · Hamburger ─────────── */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">

            {/* CTA – teal accent, hidden on xs, only for customer/business */}
            {cta && (
              <Link to={cta.to} className="hidden sm:inline-flex shrink-0">
                <Button
                  size="sm"
                  variant="accent"
                  leftIcon={<Zap className="w-3.5 h-3.5" />}
                  className="whitespace-nowrap"
                >
                  {cta.label}
                </Button>
              </Link>
            )}

            {/* Notification bell – authenticated users only */}
            {isAuthenticated && <NotificationBell />}

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* ── Auth state: User menu OR Login/Sign Up ──────────────────── */}
            {isAuthenticated ? (
              <div
                ref={menuRef}
                className="relative shrink-0"
                onKeyDown={handleMenuKeyDown}
              >
                {/* Avatar trigger button */}
                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Open user menu"
                  className="flex items-center gap-1.5 p-1 pr-2 rounded-full border border-surface-border hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500"
                >
                  <Avatar name={user?.name} initials={user?.avatarInitials} size="sm" />
                  <div className="hidden md:flex flex-col items-start text-left min-w-0 max-w-[90px] xl:max-w-[120px]">
                    <span className="text-xs font-semibold text-ink truncate leading-tight w-full">
                      {user?.name}
                    </span>
                    <span className="text-[10px] font-medium text-aqua-600 dark:text-aqua-400 capitalize leading-tight">
                      {ROLE_LABEL[effectiveRole] ?? effectiveRole}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-ink-muted shrink-0 transition-transform duration-fast ${
                      menuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown menu */}
                {menuOpen && (
                  <div
                    role="menu"
                    aria-label="User account menu"
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface-card border border-surface-border shadow-elevated py-1.5 z-50 animate-fadeIn"
                  >
                    {/* Header: name + role */}
                    <div className="px-4 py-3 border-b border-surface-border">
                      <p className="text-xs font-bold text-ink truncate">{user?.name}</p>
                      <p className="text-[11px] text-ink-muted capitalize mt-0.5">
                        {ROLE_LABEL[effectiveRole] ?? effectiveRole} Account
                      </p>
                    </div>

                    {/* Menu items */}
                    {userMenu.map((item) => (
                      <button
                        key={item.to}
                        type="button"
                        role="menuitem"
                        onClick={() => { setMenuOpen(false); navigate(item.to); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:bg-surface-muted"
                      >
                        {menuIcon(item.label)}
                        <span className="truncate">{item.label}</span>
                      </button>
                    ))}

                    {/* Logout */}
                    <div className="mt-1 border-t border-surface-border" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors focus-visible:outline-none focus-visible:bg-red-50 dark:focus-visible:bg-red-950/30"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Visitor: Login (ghost) + Sign Up (teal) */
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <Link to="/login">
                  <Button size="sm" variant="ghost" className="whitespace-nowrap">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" variant="accent" className="whitespace-nowrap">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════ *
       *  MOBILE DRAWER                                                       *
       * ════════════════════════════════════════════════════════════════════ */}
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} title="WaterLink Menu">
        <div className="space-y-4">

          {/* User card */}
          {isAuthenticated && (
            <div className="p-3 rounded-xl bg-surface-muted/70 border border-surface-border flex items-center gap-3">
              <Avatar name={user?.name} initials={user?.avatarInitials} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{user?.name}</p>
                <p className="text-xs text-aqua-600 dark:text-aqua-400 capitalize">
                  {ROLE_LABEL[effectiveRole] ?? effectiveRole}
                </p>
              </div>
            </div>
          )}

          {/* CTA */}
          {cta && (
            <Link to={cta.to} onClick={() => setMobileOpen(false)} className="block">
              <Button variant="accent" fullWidth leftIcon={<Zap className="w-4 h-4" />}>
                {cta.label}
              </Button>
            </Link>
          )}

          {/* Primary links */}
          <div className="space-y-0.5">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-aqua-50 dark:bg-aqua-950/50 text-aqua-700 dark:text-aqua-300 font-semibold'
                      : 'text-ink hover:bg-surface-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Account section */}
          {isAuthenticated ? (
            <div className="pt-3 border-t border-surface-border space-y-0.5">
              {userMenu.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm text-ink-secondary hover:text-ink hover:bg-surface-muted"
                >
                  {menuIcon(item.label)}
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-surface-border space-y-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block">
                <Button variant="outline" fullWidth>Login</Button>
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="block">
                <Button variant="accent" fullWidth>Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </Drawer>
    </>
  );
}
