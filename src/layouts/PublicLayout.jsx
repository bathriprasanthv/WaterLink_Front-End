import { Outlet } from 'react-router-dom';
import { ErrorBoundary } from '../components/feedback/ErrorBoundary';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <Navbar />
      <main className="flex-1">
        <ErrorBoundary title="Unable to display this page">
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
