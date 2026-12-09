import { ShieldCheck } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { ErrorBoundary } from '../components/feedback/ErrorBoundary';
import { Logo } from '../components/layout/Logo';
import { COMPLIANCE_NOTICES } from '../utils/constants';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="border-b border-surface-border bg-surface-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo />
          <Link
            to="/"
            className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            ← Back to Marketplace
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-5xl">
          <ErrorBoundary title="Authentication view error">
            <Outlet />
          </ErrorBoundary>
        </div>
      </main>
      <footer className="py-4 px-4 text-center text-xs text-ink-muted border-t border-surface-border bg-surface-card/60">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-aqua-600" />
          {COMPLIANCE_NOTICES.SIMULATED_PLATFORM}
        </span>
      </footer>
    </div>
  );
}
