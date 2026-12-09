import { Link } from 'react-router-dom';
import { Droplets, Home } from 'lucide-react';
import { Button } from '../../components/ui';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center bg-surface">
      <div className="w-16 h-16 rounded-2xl bg-aqua-50 dark:bg-aqua-900/30 text-aqua-600 dark:text-aqua-300 flex items-center justify-center mb-5">
        <Droplets className="w-8 h-8" />
      </div>
      <p className="text-sm font-bold text-aqua-600 dark:text-aqua-400 uppercase tracking-widest mb-2">Error 404</p>
      <h1 className="text-3xl sm:text-4xl font-display font-black text-ink mb-3">Page Not Found</h1>
      <p className="text-sm text-ink-secondary max-w-md mb-6">
        The page you are looking for does not exist or has been moved. Return to the WaterLink marketplace to explore services and providers.
      </p>
      <div className="flex gap-3">
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>Back to Home</Button>
        </Link>
        <Link to="/services">
          <Button variant="outline">Explore Services</Button>
        </Link>
      </div>
    </div>
  );
}
