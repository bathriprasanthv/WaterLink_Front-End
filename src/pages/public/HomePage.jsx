import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Eye,
  Heart,
  HelpCircle,
  MessageSquareQuote,
  Search,
  Shield,
  ShieldCheck,
  Star,
  Tag,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { marketplaceService } from '../../services/marketplaceService';
import { Card, Button, MediaImage, Spinner } from '../../components/ui';
import { getServiceFallbackImage, getServiceImage, SITE_IMAGES } from '../../data/images';
import { CategoryIcon } from '../../components/marketplace/CategoryIcon';
import { ServiceCard, ServiceCardCTA } from '../../components/marketplace/ServiceCard';
import { ProviderCard } from '../../components/marketplace/ProviderCard';
import { EmergencyWaterModal } from '../../components/marketplace/EmergencyWaterModal';
// ─── Scroll Reveal Section Component ─────────────────────────────────────────
function RevealSection({ children, className = '', delay = 0, ...props }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return (
    <section
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
      {...props}
    >
      {children}
    </section>
  );
}
import { FAQ_CATEGORIES } from '../../data/faqs';

// ─── Fade-in keyframes injected once ─────────────────────────────────────────
const FADE_IN_STYLE = `
@keyframes wl-fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.wl-fade-0 { animation: wl-fadeUp 0.4s ease both; }
.wl-fade-1 { animation: wl-fadeUp 0.4s ease 0.1s both; }
.wl-fade-2 { animation: wl-fadeUp 0.4s ease 0.2s both; }
.wl-fade-3 { animation: wl-fadeUp 0.4s ease 0.3s both; }
`;

// ─── Quick category chips ─────────────────────────────────────────────────────
const QUICK_CATS = [
  { label: 'Water Tanker', icon: <Droplets className="w-3.5 h-3.5" />, slug: 'water-supply' },
  { label: 'Borewell',     icon: <Zap       className="w-3.5 h-3.5" />, slug: 'borewell'    },
  { label: 'Plumbing',     icon: <Wrench    className="w-3.5 h-3.5" />, slug: 'plumbing'    },
  { label: 'RO Service',   icon: <Star      className="w-3.5 h-3.5" />, slug: 'purification'},
];

// ─── How It Works ─────────────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  { step: 1, icon: <Droplets className="w-6 h-6" />,     title: 'Post Requirement',          desc: 'Describe your water need and location.' },
  { step: 2, icon: <MessageSquareQuote className="w-6 h-6" />,  title: 'Receive Quotations',   desc: 'Verified providers send competitive quotes.' },
  { step: 3, icon: <Eye className="w-6 h-6" />,          title: 'Compare & Choose',    desc: 'Side-by-side comparison with commissions shown.' },
  { step: 4, icon: <CheckCircle2 className="w-6 h-6" />, title: 'Book & Pay Securely',       desc: 'Confirm and pay via simulated escrow.' },
  { step: 5, icon: <Star className="w-6 h-6" />,         title: 'Review Experience',    desc: 'Rate providers to help the community.' },
];

// ─── Trust Principles ─────────────────────────────────────────────────────────
const TRUST_BADGES_HERO = [
  { icon: <ShieldCheck className="w-4 h-4" />, label: 'Verified Providers' },
  { icon: <Droplets    className="w-4 h-4" />, label: 'Potable / Non-Potable Marked' },
  { icon: <Tag         className="w-4 h-4" />, label: 'Transparent Pricing' },
];

const TRUST_PRINCIPLES = [
  { icon: <ShieldCheck className="w-6 h-6" />, title: 'Verified Providers',          desc: 'Document-reviewed, never paid for. Verification is earned.' },
  { icon: <Droplets className="w-6 h-6" />,    title: 'Potable vs Non-Potable',      desc: 'Every listing and quote clearly marks water type.' },
  { icon: <Tag className="w-6 h-6" />,          title: 'Transparent Commission',      desc: 'Commission % shown before you book. No hidden fees.' },
  { icon: <Star className="w-6 h-6" />,         title: 'Genuine Reviews',             desc: 'Only verified post-booking reviews. No fake ratings.' },
  { icon: <Shield className="w-6 h-6" />,       title: 'No Sold Badges',              desc: 'Premium plans unlock tools, never Verified status.' },
  { icon: <Eye className="w-6 h-6" />,          title: 'Labelled Ads',                desc: 'All paid placements carry a clear Sponsored tag.' },
  { icon: <Heart className="w-6 h-6" />,        title: 'Free for Customers',          desc: 'Basic access is ₹0/month, always. No gatekeeping.' },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name: 'Priya R.',  city: 'Namakkal',  rating: 5, text: 'Found a certified water tanker within 2 hours. The potable/non-potable distinction gave me real confidence.' },
  { name: 'Rajan M.',  city: 'Salem',     rating: 5, text: 'Booked borewell drilling at a competitive price. Commission was shown upfront — no nasty surprises.' },
  { name: 'Deepa S.',  city: 'Coimbatore',rating: 4, text: 'RO technician arrived on time. The verified badge meant real documents, not just a paid badge.' },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: '10,000+', label: 'Bookings and counting' },
  { value: '500+',    label: 'Registered providers'  },
  { value: '50+',     label: 'Cities served'          },
  { value: '4.8★',   label: 'Avg. customer rating'   },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery,       setSearchQuery]       = useState('');
  const [categories,        setCategories]        = useState([]);
  const [featuredProviders, setFeaturedProviders] = useState([]);
  const [loading,           setLoading]           = useState(true);
  const [emergencyOpen,     setEmergencyOpen]     = useState(false);
  const [videoError,        setVideoError]        = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Fetch categories + featured providers
  useEffect(() => {
    setLoading(true);
    Promise.all([
      marketplaceService.getCategories(),
      marketplaceService.getProviders({ sort: 'recommended' }),
    ])
      .then(([cats, providers]) => {
        setCategories(cats);
        setFeaturedProviders(providers.filter((p) => p.isSponsored).slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/providers${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
  };

  // Show video only when: browser hasn't blocked it AND user accepts motion
  const showVideo = !prefersReducedMotion && !videoError;

  // Get first 3 FAQ items for preview
  const previewFaqs = FAQ_CATEGORIES.flatMap((c) => c.items).slice(0, 4);

  return (
    <div className="min-h-screen bg-surface dark:bg-surface">

      {/* Inject fade-in keyframes once */}
      <style>{FADE_IN_STYLE}</style>

      {/* ══════════════════════════════════════════════════════════════════════
        HERO — DO NOT CHANGE
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-navy-950 text-white flex flex-col"
        style={{ minHeight: 'clamp(480px, 85vh, 820px)' }}
        aria-label="Hero"
      >
        {/* ── Video OR poster fallback ───────────────────────────────── */}
        {showVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={SITE_IMAGES.heroBg}
            onError={() => setVideoError(true)}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="/videos/VEDIO_SERVICE.mp4" type="video/mp4" />
            <img
              src={SITE_IMAGES.heroBg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
          </video>
        ) : (
          <MediaImage
            src={SITE_IMAGES.heroBg}
            fallbackSrc={SITE_IMAGES.heroIllustration}
            alt="WaterLink verified water supply tanker and services"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}

        {/* ── Light directional overlay — video shows through ────────────── */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(6,22,41,0.42) 0%, rgba(10,37,64,0.30) 50%, rgba(10,37,64,0.18) 100%)',
          }}
        />

        {/* ── Soft gradient only behind the text block ──────────────────── */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 48%, rgba(6,22,41,0.38) 0%, transparent 80%)',
          }}
        />

        {/* ── Centered content — vertically fills the hero ──────────────── */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center gap-0">

          {/* Headline */}
          <h1
            className="wl-fade-0 text-[1.75rem] sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-display font-black tracking-tight text-white"
            style={{ textShadow: '0 2px 12px rgba(6,22,41,0.55)' }}
          >
            One Platform.{' '}
            <span className="text-aqua-400 whitespace-nowrap">Every Water Need.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="wl-fade-1 mt-5 text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-snug"
            style={{ textShadow: '0 1px 6px rgba(6,22,41,0.45)' }}
          >
            Book verified water tankers, borewells, plumbers and RO services across Tamil Nadu.
          </p>

          {/* Pill-shaped search bar */}
          <form
            onSubmit={handleSearch}
            className="wl-fade-2 mt-7 w-full max-w-lg mx-auto flex items-center bg-white rounded-full shadow-elevated overflow-hidden"
            style={{ boxShadow: '0 4px 24px rgba(6,22,41,0.18)' }}
          >
            <Search className="ml-4 w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Water tanker, borewell, RO service…"
              className="flex-1 px-3 py-3.5 text-navy-900 bg-transparent placeholder:text-slate-400 focus:outline-none text-sm"
            />
            <button
              type="submit"
              className="shrink-0 m-1.5 px-5 py-2.5 bg-aqua-500 hover:bg-aqua-400 text-white text-sm font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-400 focus-visible:ring-offset-1"
            >
              Find Providers
            </button>
          </form>

          {/* Quick-category chips */}
          <div className="wl-fade-3 mt-5 flex flex-wrap justify-center gap-2.5">
            {QUICK_CATS.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate(`/providers?category=${cat.slug}`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-400"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.22)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Frosted trust strip pinned to the bottom of the hero ──────── */}
        <div
          className="relative z-10 w-full"
          style={{
            background: 'rgba(6,22,41,0.45)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-2.5 px-4 py-3.5">
            {TRUST_BADGES_HERO.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-white/80">
                <span className="text-aqua-400 shrink-0">{b.icon}</span>
                <span className="text-xs font-medium leading-snug">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
        SERVICE CATEGORY GRID
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection
        id="services"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                Browse by Service Category
              </h2>
              <p className="text-ink-secondary mt-1.5 text-sm max-w-lg">
                11 water service categories — potable and non-potable clearly separated. Find exactly what you need.
              </p>
            </div>
            <Link
              to="/services"
              className="hidden sm:flex items-center gap-1 text-sm text-aqua-600 dark:text-aqua-400 hover:underline shrink-0"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-8">
              {categories.map((cat) => (
                <ServiceCard key={cat.id} category={cat} variant="compact" />
              ))}
              {/* 12th card: CTA */}
              <ServiceCardCTA />
            </div>
          )}

          {/* Mobile "View all" link */}
          <div className="sm:hidden text-center mt-6">
            <Link to="/services" className="text-sm text-aqua-600 dark:text-aqua-400 font-medium hover:underline">
              View all services →
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        HOW IT WORKS — 5 steps with connecting line
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-muted dark:bg-navy-950/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink text-center mb-2">
            How It Works
          </h2>
          <p className="text-center text-ink-secondary mb-14 text-sm max-w-md mx-auto">
            From requirement to review — five transparent steps.
          </p>

          <div className="relative">
            {/* Connecting line behind steps — desktop only */}
            <div className="hidden sm:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-aqua-200 via-aqua-400 to-aqua-200 dark:from-aqua-900 dark:via-aqua-600 dark:to-aqua-900 rounded-full" />

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-8 sm:gap-4">
              {HOW_IT_WORKS.map((step) => (
                <div key={step.step} className="flex flex-col items-center text-center gap-3 relative">
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-aqua-500 to-navy-800 text-white flex items-center justify-center shadow-elevated shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-aqua-500 uppercase tracking-widest">Step {step.step}</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{step.title}</p>
                    <p className="text-xs text-ink-secondary mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/how-it-works">
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Full Workflow Guide
              </Button>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        FEATURED PROVIDERS
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
              Featured Providers
            </h2>
            <Link
              to="/providers"
              className="text-sm text-aqua-600 dark:text-aqua-400 hover:underline flex items-center gap-1 shrink-0"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Sponsored disclosure */}
          <div className="flex items-center gap-2 mb-8">
            <Tag className="w-4 h-4 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Sponsored providers pay for placement. Sponsored label is always shown. All listings are independently verified.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-10"><Spinner size="lg" /></div>
          ) : featuredProviders.length === 0 ? (
            <p className="text-center text-ink-secondary">No sponsored providers at this time.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProviders.map((provider) => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          )}
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        WHY WATERLINK — 7 Trust Principles
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-muted dark:bg-navy-950/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink text-center mb-2">
            Why WaterLink?
          </h2>
          <p className="text-center text-ink-secondary mb-12 text-sm max-w-lg mx-auto">
            Seven principles that make our marketplace different — built on trust, not marketing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PRINCIPLES.map((item) => (
              <Card key={item.title} padding="md" className="flex flex-col items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-aqua-50 dark:bg-aqua-950/50 text-aqua-600 dark:text-aqua-400 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-display font-bold text-ink">{item.title}</h3>
                  <p className="text-xs text-ink-secondary mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        STATS BAR
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="bg-gradient-to-r from-navy-900 to-aqua-900 py-14 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center text-white">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-display font-black text-aqua-300">{s.value}</p>
              <p className="text-xs sm:text-sm text-navy-200 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-navy-400 mt-6">
          Numbers are indicative and updated periodically — not independently certified.
        </p>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        TESTIMONIALS
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink text-center mb-2">
            What Customers Say
          </h2>
          <p className="text-center text-ink-secondary mb-10 text-sm">
            Real reviews from verified bookings across Tamil Nadu.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-ink-secondary italic flex-1">"{t.text}"</p>
                <div className="pt-3 border-t border-surface-border mt-auto">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.city}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        FOR PROVIDERS CTA BAND
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-aqua-50 to-navy-50 dark:from-navy-900/50 dark:to-aqua-950/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink mb-3">
            Are you a water service provider?
          </h2>
          <p className="text-ink-secondary mb-8 text-sm sm:text-base leading-relaxed">
            Join 500+ providers on WaterLink. Grow your business with transparent commissions,
            verified listings, and access to thousands of customers across Tamil Nadu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/for-providers">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Learn More
              </Button>
            </Link>
            <Link to="/register/provider">
              <Button variant="outline" size="lg">
                Register as Provider
              </Button>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        FOR BUSINESS CTA BAND
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-navy-900 to-navy-950 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3">
            Managing water for your business?
          </h2>
          <p className="text-navy-200 mb-8 text-sm sm:text-base leading-relaxed">
            Apartments, factories, hospitals — manage multiple locations, recurring contracts,
            supplier scorecards and monthly expense reports from one dashboard.
          </p>
          <Link to="/for-business">
            <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Explore Business Plans
            </Button>
          </Link>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        PRICING TEASER
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink mb-2">
            Simple, Transparent Pricing
          </h2>
          <p className="text-ink-secondary mb-8 text-sm max-w-lg mx-auto">
            Free for customers. Providers pay only on successful transactions. No hidden costs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {[
              { title: 'Customers', price: '₹0', desc: 'Browse, compare and book — always free.' },
              { title: 'Providers', price: '2–12%', desc: 'Category-based commission on completed jobs.' },
              { title: 'Business', price: '₹999/mo', desc: 'Multi-site dashboards and expense tracking.' },
            ].map((p) => (
              <Card key={p.title} padding="md" className="text-center">
                <p className="text-xs font-bold text-aqua-500 uppercase tracking-widest">{p.title}</p>
                <p className="text-3xl font-display font-black text-ink mt-2">{p.price}</p>
                <p className="text-xs text-ink-secondary mt-2">{p.desc}</p>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/pricing">
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                See All Plans & Commission Rates
              </Button>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        FAQ PREVIEW (Accordion)
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-muted dark:bg-navy-950/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink text-center mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-ink-secondary mb-10 text-sm">
            Quick answers to the most common questions.
          </p>

          <div className="space-y-3">
            {previewFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-surface-card dark:bg-surface-card border border-surface-border rounded-2xl overflow-hidden transition-shadow duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-500 focus-visible:ring-inset"
                >
                  <span className="text-sm font-semibold text-ink">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4">
                    <p className="text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/faq">
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ══════════════════════════════════════════════════════════════════════
        FINAL CTA BAND
      ══════════════════════════════════════════════════════════════════════ */}
      <RevealSection className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-aqua-600 to-navy-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3">
            Ready to solve your water needs?
          </h2>
          <p className="text-white/80 mb-8 text-sm sm:text-base">
            Join thousands of customers and providers on Tamil Nadu's water services marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Get Started Free
              </Button>
            </Link>
            <Link to="/services">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Browse Services
              </Button>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* Emergency modal */}
      <EmergencyWaterModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </div>
  );
}
