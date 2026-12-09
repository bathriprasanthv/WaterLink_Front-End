import {
  Building2,
  Compass,
  Container,
  Droplets,
  Factory,
  Filter,
  FlaskConical,
  Gauge,
  Sprout,
  Waves,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  Droplets,
  Compass,
  Wrench,
  Gauge,
  Container,
  Filter,
  FlaskConical,
  Factory,
  Sprout,
  Building2,
  Waves,
};

export function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Droplets;
  return <Icon className={className} />;
}
