// ─── NAV LINKS PER ROLE ────────────────────────────────────────────────────────
// Single source-of-truth for all navigation. Import getNavConfigForRole() in
// Navbar.jsx; never hard-code links in JSX.
//
// Fields:
//   to    – React Router path (must exist in routes/index.jsx)
//   label – visible text
//   end   – passed to <NavLink end> so parent paths don't stay active

export const NAV_LINKS_BY_ROLE = {
  visitor: [
    { to: '/services',      label: 'Services' },
    { to: '/providers',     label: 'Find Providers' },
    { to: '/how-it-works',  label: 'How It Works' },
    { to: '/pricing',       label: 'Pricing' },
    { to: '/for-providers', label: 'For Providers' },
    { to: '/for-business',  label: 'For Business' },
  ],
  customer: [
    { to: '/services',           label: 'Services' },
    { to: '/providers',          label: 'Find Providers' },
    { to: '/customer/requests',  label: 'My Requests' },
    { to: '/customer/bookings',  label: 'My Bookings' },
    { to: '/pricing',            label: 'Pricing' },
  ],
  business: [
    { to: '/services',          label: 'Services' },
    { to: '/providers',         label: 'Find Providers' },
    { to: '/business/requests', label: 'My Requests' },
    { to: '/business/bookings', label: 'My Bookings' },
    { to: '/pricing',           label: 'Pricing' },
    { to: '/business',          label: 'Business Dashboard', end: true },
  ],
  provider: [
    { to: '/provider',              label: 'Dashboard',    end: true },
    { to: '/provider/enquiries',    label: 'Enquiries' },
    { to: '/provider/bookings',     label: 'Bookings' },
    { to: '/provider/earnings',     label: 'Earnings' },
    { to: '/provider/subscription', label: 'Subscription' },
  ],
  admin: [
    { to: '/admin',              label: 'Dashboard',         end: true },
    { to: '/admin/providers',    label: 'Providers' },
    { to: '/admin/verification', label: 'Verification Queue' },
    { to: '/admin/bookings',     label: 'Bookings' },
    { to: '/admin/disputes',     label: 'Disputes' },
    { to: '/admin/analytics',    label: 'Analytics' },
  ],
};

// ─── CTA BUTTON PER ROLE ────────────────────────────────────────────────────────
// null = no CTA button shown.
export const NAV_CTA_BY_ROLE = {
  visitor:  null,
  customer: { label: 'Need Water Now', to: '/customer/requests/new?emergency=1' },
  business: { label: 'New Request',    to: '/business/requests/new' },
  provider: null,
  admin:    null,
};

// ─── USER MENU ITEMS PER ROLE ───────────────────────────────────────────────────
// "Logout" is always appended by Navbar.jsx — don't list it here.
export const USER_MENU_BY_ROLE = {
  customer: [
    { label: 'Dashboard',       to: '/customer' },
    { label: 'Profile',         to: '/customer/profile' },
    { label: 'Saved Addresses', to: '/customer/addresses' },
    { label: 'Payments',        to: '/customer/payments' },
    { label: 'Support',         to: '/customer/support' },
  ],
  business: [
    { label: 'Dashboard',       to: '/business' },
    { label: 'Profile',         to: '/business/profile' },
    { label: 'Saved Addresses', to: '/business/addresses' },
    { label: 'Locations',       to: '/business/locations' },
    { label: 'Expense Reports', to: '/business/reports' },
    { label: 'Payments',        to: '/business/payments' },
    { label: 'Support',         to: '/business/support' },
  ],
  provider: [
    { label: 'Dashboard',                  to: '/provider' },
    { label: 'Business Profile',           to: '/provider/profile' },
    { label: 'Documents & Verification',   to: '/provider/verification' },
    { label: 'Subscription',               to: '/provider/subscription' },
  ],
  admin: [
    { label: 'Dashboard',  to: '/admin' },
    { label: 'Audit Log',  to: '/admin/audit-log' },
  ],
};

// ─── HELPER ─────────────────────────────────────────────────────────────────────
export function getNavConfigForRole(role, isAuthenticated) {
  const effectiveRole = isAuthenticated && NAV_LINKS_BY_ROLE[role] ? role : 'visitor';
  return {
    effectiveRole,
    links:    NAV_LINKS_BY_ROLE[effectiveRole],
    cta:      NAV_CTA_BY_ROLE[effectiveRole]   || null,
    userMenu: USER_MENU_BY_ROLE[effectiveRole]  || [],
  };
}
