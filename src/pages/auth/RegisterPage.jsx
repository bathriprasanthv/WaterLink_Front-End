import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { CUSTOMER_TYPES, TAMIL_NADU_CITIES } from '../../utils/constants';
import { Badge, Button, Card, Input, MediaImage, Select } from '../../components/ui';
import { SITE_IMAGES } from '../../data/images';

export default function RegisterPage() {
  const { registerCustomer, dashboardPathForRole, authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    customerType: 'household',
    city: 'Namakkal',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.password.length < 4) {
      toast.error('Invalid details', 'Please enter your name, email, and a password (min 4 chars).');
      return;
    }
    try {
      const user = await registerCustomer(form);
      toast.success('Account created', `Welcome to WaterLink, ${user.name}!`);
      navigate(dashboardPathForRole(user.role), { replace: true });
    } catch (err) {
      toast.error('Registration failed', err.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch max-w-5xl mx-auto">
      <Card padding="none" className="lg:col-span-2 overflow-hidden hidden lg:flex flex-col justify-between bg-navy-950 text-white border-navy-800">
        <div className="relative h-56 overflow-hidden">
          <MediaImage
            src={SITE_IMAGES.registerPanel}
            fallbackSrc={SITE_IMAGES.placeholder}
            alt="WaterLink residential and business water services"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <Badge variant="aqua" className="mb-2">Trusted Across Tamil Nadu</Badge>
            <h2 className="text-xl font-display font-bold text-white">One Account. Every Water Need.</h2>
          </div>
        </div>
        <div className="p-6 space-y-3 text-xs text-navy-200 flex-1">
          <p>• Compare quotes from document-verified providers with upfront commissions.</p>
          <p>• Clear separation between potable drinking water and non-potable utility water.</p>
          <p>• Track 9-stage fulfillment, invoices, and recurring tanker or AMC schedules.</p>
        </div>
      </Card>

      <Card className="lg:col-span-3">
        <div className="mb-6">
          <Badge variant="aqua" className="mb-2">Customer &amp; Business Signup</Badge>
          <h1 className="text-2xl font-display font-black text-ink">Create Your WaterLink Account</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Book tankers, borewell drilling, plumbing, RO maintenance, or enterprise water contracts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name or Organization"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Karthik S. or GreenValley Apartments"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Email Address"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
            <Input
              label="Phone Number"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Account Type"
              value={form.customerType}
              onChange={(e) => setForm({ ...form, customerType: e.target.value })}
              options={CUSTOMER_TYPES.map((t) => ({ value: t.id, label: t.label }))}
            />
            <Select
              label="Primary City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
            />
          </div>
          <Input
            label="Password"
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Minimum 4 characters"
          />

          <Button type="submit" fullWidth loading={authLoading} leftIcon={<UserPlus className="w-4 h-4" />}>
            Create Account
          </Button>
        </form>

        <div className="mt-5 pt-4 border-t border-surface-border flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
          <span>
            Already have an account?{' '}
            <Link to="/login" className="text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
              Sign In
            </Link>
          </span>
          <Link to="/register/provider" className="text-aqua-600 dark:text-aqua-400 font-semibold hover:underline">
            Register as Service Provider →
          </Link>
        </div>
      </Card>
    </div>
  );
}
