import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PublicLayout } from '../layouts/PublicLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Spinner } from '../components/ui';

// Lazy load pages
const HomePage = lazy(() => import('../pages/public/HomePage'));
const ServicesPage = lazy(() => import('../pages/public/ServicesPage'));
const CategoryDetailPage = lazy(() => import('../pages/public/CategoryDetailPage'));
const ProvidersPage = lazy(() => import('../pages/public/ProvidersPage'));
const ProviderProfilePage = lazy(() => import('../pages/public/ProviderProfilePage'));
const HowItWorksPage = lazy(() => import('../pages/public/HowItWorksPage'));
const PricingPage = lazy(() => import('../pages/public/PricingPage'));
const ForProvidersPage = lazy(() => import('../pages/public/ForProvidersPage'));
const ForBusinessPage = lazy(() => import('../pages/public/ForBusinessPage'));
const AboutPage = lazy(() => import('../pages/public/AboutPage'));
const ContactPage = lazy(() => import('../pages/public/ContactPage'));
const FAQPage = lazy(() => import('../pages/public/FAQPage'));
const TermsPage = lazy(() => import('../pages/public/TermsPage'));
const PrivacyPage = lazy(() => import('../pages/public/PrivacyPage'));
const CommissionPolicyPage = lazy(() => import('../pages/public/CommissionPolicyPage'));
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'));

const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const RegisterProviderPage = lazy(() => import('../pages/auth/RegisterProviderPage'));
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'));

const CustomerDashboard = lazy(() => import('../pages/customer/CustomerDashboard'));
const NewRequestWizard = lazy(() => import('../pages/customer/NewRequestWizard'));
const MyRequestsPage = lazy(() => import('../pages/customer/MyRequestsPage'));
const RequestDetailPage = lazy(() => import('../pages/customer/RequestDetailPage'));
const CompareQuotesPage = lazy(() => import('../pages/customer/CompareQuotesPage'));
const BookingsPage = lazy(() => import('../pages/customer/BookingsPage'));
const BookingDetailPage = lazy(() => import('../pages/customer/BookingDetailPage'));
const RecurringPage = lazy(() => import('../pages/customer/RecurringPage'));
const AddressesPage = lazy(() => import('../pages/customer/AddressesPage'));
const PaymentsPage = lazy(() => import('../pages/customer/PaymentsPage'));
const ReviewsPage = lazy(() => import('../pages/customer/ReviewsPage'));
const DisputesPage = lazy(() => import('../pages/customer/DisputesPage'));
const NotificationsPage = lazy(() => import('../pages/customer/NotificationsPage'));
const CustomerProfilePage = lazy(() => import('../pages/customer/CustomerProfilePage'));
const SupportPage = lazy(() => import('../pages/customer/SupportPage'));

const BusinessDashboard = lazy(() => import('../pages/business/BusinessDashboard'));
const BusinessLocationsPage = lazy(() => import('../pages/business/BusinessLocationsPage'));
const BusinessReportsPage = lazy(() => import('../pages/business/BusinessReportsPage'));
const BusinessSuppliersPage = lazy(() => import('../pages/business/BusinessSuppliersPage'));

const ProviderDashboard = lazy(() => import('../pages/provider/ProviderDashboard'));
const ProviderProfileEditPage = lazy(() => import('../pages/provider/ProviderProfileEditPage'));
const ProviderVerificationPage = lazy(() => import('../pages/provider/ProviderVerificationPage'));
const ProviderServicesPage = lazy(() => import('../pages/provider/ProviderServicesPage'));
const EnquiriesPage = lazy(() => import('../pages/provider/EnquiriesPage'));
const SubmitQuotationPage = lazy(() => import('../pages/provider/SubmitQuotationPage'));
const ProviderBookingsPage = lazy(() => import('../pages/provider/ProviderBookingsPage'));
const EarningsPage = lazy(() => import('../pages/provider/EarningsPage'));
const SubscriptionPage = lazy(() => import('../pages/provider/SubscriptionPage'));
const ProviderReviewsPage = lazy(() => import('../pages/provider/ProviderReviewsPage'));
const ProviderAnalyticsPage = lazy(() => import('../pages/provider/ProviderAnalyticsPage'));

const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminCustomersPage = lazy(() => import('../pages/admin/AdminCustomersPage'));
const AdminProvidersPage = lazy(() => import('../pages/admin/AdminProvidersPage'));
const AdminVerificationPage = lazy(() => import('../pages/admin/AdminVerificationPage'));
const AdminCategoriesPage = lazy(() => import('../pages/admin/AdminCategoriesPage'));
const AdminBookingsPage = lazy(() => import('../pages/admin/AdminBookingsPage'));
const AdminCommissionsPage = lazy(() => import('../pages/admin/AdminCommissionsPage'));
const AdminSubscriptionsPage = lazy(() => import('../pages/admin/AdminSubscriptionsPage'));
const AdminAdsPage = lazy(() => import('../pages/admin/AdminAdsPage'));
const AdminPaymentsPage = lazy(() => import('../pages/admin/AdminPaymentsPage'));
const AdminDisputesPage = lazy(() => import('../pages/admin/AdminDisputesPage'));
const AdminFraudPage = lazy(() => import('../pages/admin/AdminFraudPage'));
const AdminAuditLogPage = lazy(() => import('../pages/admin/AdminAuditLogPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <Spinner size="lg" />
    </div>
  );
}

function RequireAuth({ children }) {
  const { user, authLoading } = useAuth();
  const location = useLocation();
  if (authLoading) return <PageLoader />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

function RequireRole({ roles, children }) {
  const { user, role, authLoading } = useAuth();
  const location = useLocation();
  if (authLoading) return <PageLoader />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!roles.includes(role)) {
    // Show a clear "wrong role" page instead of silently bouncing to /
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface p-6">
        <div className="max-w-md w-full bg-surface-card border border-surface-border rounded-panel shadow-elevated p-6 sm:p-8 text-center space-y-5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/40 text-red-500 text-3xl">🚫</div>
          <h1 className="text-2xl font-display font-black text-ink">Access Denied</h1>
          <p className="text-sm text-ink-secondary">
            You are signed in as <strong className="text-ink capitalize">{role}</strong>, but this workspace requires{' '}
            <strong className="text-ink">{roles.join(' or ')}</strong> access.
          </p>
          <p className="text-sm text-ink-secondary">
            Please sign out and log in with the correct demo account.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/login" className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors">
              Go to Login
            </a>
            <a href="/" className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-surface-border text-sm font-semibold text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors">
              Public Home
            </a>
          </div>
        </div>
      </div>
    );
  }
  return children;
}

function RedirectIfAuth({ children }) {
  const { user, role, authLoading } = useAuth();
  if (authLoading) return <PageLoader />;
  if (user) {
    const paths = { customer: '/customer', business: '/business', provider: '/provider', admin: '/admin' };
    return <Navigate to={paths[role] || '/'} replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<CategoryDetailPage />} />
          <Route path="/providers" element={<ProvidersPage />} />
          <Route path="/providers/:id" element={<ProviderProfilePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/for-providers" element={<ForProvidersPage />} />
          <Route path="/for-business" element={<ForBusinessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/commission-policy" element={<CommissionPolicyPage />} />
        </Route>

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<RedirectIfAuth><LoginPage /></RedirectIfAuth>} />
          <Route path="/register" element={<RedirectIfAuth><RegisterPage /></RedirectIfAuth>} />
          <Route path="/register/provider" element={<RedirectIfAuth><RegisterProviderPage /></RedirectIfAuth>} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        {/* Customer Routes */}
        <Route path="/customer" element={<RequireRole roles={['customer', 'business']}><DashboardLayout /></RequireRole>}>
          <Route index element={<CustomerDashboard />} />
          <Route path="request/new" element={<NewRequestWizard />} />
          <Route path="requests/new" element={<NewRequestWizard />} />
          <Route path="requests" element={<MyRequestsPage />} />
          <Route path="requests/:id" element={<RequestDetailPage />} />
          <Route path="compare/:requestId" element={<CompareQuotesPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="bookings/:id" element={<BookingDetailPage />} />
          <Route path="recurring" element={<RecurringPage />} />
          <Route path="addresses" element={<AddressesPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="disputes" element={<DisputesPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<CustomerProfilePage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>

        {/* Business Routes */}
        <Route path="/business" element={<RequireRole roles={['business']}><DashboardLayout /></RequireRole>}>
          <Route index element={<BusinessDashboard />} />
          <Route path="request/new" element={<NewRequestWizard />} />
          <Route path="requests/new" element={<NewRequestWizard />} />
          <Route path="requests" element={<MyRequestsPage />} />
          <Route path="requests/:id" element={<RequestDetailPage />} />
          <Route path="compare/:requestId" element={<CompareQuotesPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="bookings/:id" element={<BookingDetailPage />} />
          <Route path="recurring" element={<RecurringPage />} />
          <Route path="addresses" element={<BusinessLocationsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="disputes" element={<DisputesPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<CustomerProfilePage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="locations" element={<BusinessLocationsPage />} />
          <Route path="reports" element={<BusinessReportsPage />} />
          <Route path="suppliers" element={<BusinessSuppliersPage />} />
        </Route>

        {/* Provider Routes */}
        <Route path="/provider" element={<RequireRole roles={['provider']}><DashboardLayout /></RequireRole>}>
          <Route index element={<ProviderDashboard />} />
          <Route path="profile" element={<ProviderProfileEditPage />} />
          <Route path="verification" element={<ProviderVerificationPage />} />
          <Route path="services" element={<ProviderServicesPage />} />
          <Route path="enquiries" element={<EnquiriesPage />} />
          <Route path="enquiries/:requestId/quote" element={<SubmitQuotationPage />} />
          <Route path="bookings" element={<ProviderBookingsPage />} />
          <Route path="earnings" element={<EarningsPage />} />
          <Route path="subscription" element={<SubscriptionPage />} />
          <Route path="reviews" element={<ProviderReviewsPage />} />
          <Route path="analytics" element={<ProviderAnalyticsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<RequireRole roles={['admin']}><DashboardLayout /></RequireRole>}>
          <Route index element={<AdminDashboard />} />
          <Route path="customers" element={<AdminCustomersPage />} />
          <Route path="providers" element={<AdminProvidersPage />} />
          <Route path="verification" element={<AdminVerificationPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="commissions" element={<AdminCommissionsPage />} />
          <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
          <Route path="ads" element={<AdminAdsPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
          <Route path="disputes" element={<AdminDisputesPage />} />
          <Route path="fraud" element={<AdminFraudPage />} />
          <Route path="audit" element={<AdminAuditLogPage />} />
          <Route path="audit-log" element={<AdminAuditLogPage />} />
          <Route path="analytics" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
