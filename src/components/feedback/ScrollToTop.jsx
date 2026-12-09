import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname } = useLocation();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowButton(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showButton) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-30 w-10 h-10 rounded-full bg-navy-900 text-white dark:bg-aqua-500 dark:text-navy-950 shadow-elevated flex items-center justify-center hover:scale-105 transition-transform"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
