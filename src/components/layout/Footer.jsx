import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ShieldCheck, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPLIANCE_NOTICES } from '../../utils/constants';
import { Logo } from './Logo';

const SERVICE_LINKS = [
  { label: 'Water Supply', to: '/services/water-supply' },
  { label: 'Borewell Services', to: '/services/borewell' },
  { label: 'Plumbing', to: '/services/plumbing' },
  { label: 'RO & Purification', to: '/services/purification' },
  { label: 'Tank Cleaning', to: '/services/tank-services' },
  { label: 'All 11 Categories', to: '/services' },
];

const COMPANY_LINKS = [
  { label: 'About WaterLink', to: '/about' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing & Commission', to: '/pricing' },
  { label: 'Contact & Support', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
];

const PROVIDER_LINKS = [
  { label: 'Partner as Provider', to: '/for-providers' },
  { label: 'Provider Registration', to: '/register/provider' },
  { label: 'Business & Apartments', to: '/for-business' },
];

const LEGAL_LINKS = [
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Commission Policy', to: '/commission-policy' },
];

const SOCIAL_LINKS = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
];

function FooterLinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-sm text-navy-200 hover:text-aqua-300 transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand column — spans 2 on lg */}
          <div className="lg:col-span-2 space-y-5">
            <Logo inverted />
            <p className="text-sm text-navy-200 leading-relaxed max-w-xs">
              Multi-vendor water services marketplace uniting tankers, borewells, plumbing,
              purification, testing, and wastewater management across Tamil Nadu.
            </p>
            {/* Contact info */}
            <div className="space-y-2">
              <a
                href="mailto:support@waterlink.example.in"
                className="flex items-center gap-2 text-sm text-navy-200 hover:text-aqua-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-aqua-400 shrink-0" />
                support@waterlink.example.in
              </a>
              <a
                href="tel:+919842700000"
                className="flex items-center gap-2 text-sm text-navy-200 hover:text-aqua-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-aqua-400 shrink-0" />
                +91 98427 00000
              </a>
              <div className="flex items-center gap-2 text-sm text-navy-200">
                <MapPin className="w-4 h-4 text-aqua-400 shrink-0" />
                Tamil Nadu, India
              </div>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-navy-800 border border-navy-700 flex items-center justify-center text-navy-200 hover:text-aqua-300 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          <FooterLinkColumn title="Services" links={SERVICE_LINKS} />
          <FooterLinkColumn title="Company" links={COMPANY_LINKS} />
          <FooterLinkColumn title="For Providers" links={PROVIDER_LINKS} />

          {/* Legal + Compliance */}
          <div>
            <FooterLinkColumn title="Legal" links={LEGAL_LINKS} />
            <div className="mt-6 rounded-xl bg-navy-900/90 border border-navy-800 p-3 text-xs text-navy-200 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-aqua-300">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Compliance</span>
              </div>
              <p>{COMPLIANCE_NOTICES.NO_SAFETY_CLAIM}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-300">
          <p>© {new Date().getFullYear()} WaterLink Ecosystem. Built for Tamil Nadu water services.</p>
          <p className="text-amber-300/90">{COMPLIANCE_NOTICES.SIMULATED_PLATFORM}</p>
        </div>
      </div>
    </footer>
  );
}
