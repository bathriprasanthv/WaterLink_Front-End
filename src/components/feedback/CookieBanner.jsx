import { Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Button } from '../ui/Button';

export function CookieBanner() {
  const [consent, setConsent] = useLocalStorage('waterlink_cookie_consent', null);

  if (consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and demo storage consent"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 rounded-panel border border-surface-border bg-surface-card p-4 shadow-elevated"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-aqua-50 dark:bg-aqua-900/40 text-aqua-600 dark:text-aqua-300 flex items-center justify-center shrink-0">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="text-xs text-ink-secondary leading-relaxed">
          <p className="font-semibold text-ink text-sm mb-1">Cookies & Local Demo Storage</p>
          WaterLink uses essential browser storage for theme preference, demo authentication, and mock booking state.{' '}
          <Link to="/privacy" className="text-aqua-600 dark:text-aqua-400 underline font-medium">
            Privacy Policy
          </Link>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2">
        <Button size="xs" variant="outline" onClick={() => setConsent('essential')}>
          Essential Only
        </Button>
        <Button size="xs" variant="primary" onClick={() => setConsent('accepted')}>
          Accept All
        </Button>
      </div>
    </div>
  );
}
