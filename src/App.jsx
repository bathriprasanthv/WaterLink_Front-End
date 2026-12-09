import AppRoutes from './routes/index';
import { CookieBanner } from './components/feedback/CookieBanner';
import { ErrorBoundary } from './components/feedback/ErrorBoundary';
import { ScrollToTop } from './components/feedback/ScrollToTop';
import { ToastContainer } from './components/feedback/ToastContainer';

export default function App() {
  return (
    <ErrorBoundary title="WaterLink encountered an error">
      <ScrollToTop />
      <AppRoutes />
      <ToastContainer />
      <CookieBanner />
    </ErrorBoundary>
  );
}
