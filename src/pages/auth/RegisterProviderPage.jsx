import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { COMPLIANCE_NOTICES, PROVIDER_TYPES, TAMIL_NADU_CITIES } from '../../utils/constants';
import { Badge, Button, Card, Checkbox, FileUpload, Input, Select, Stepper } from '../../components/ui';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

const STEPS = ['Business Info', 'Categories & Areas', 'Verification Docs'];

export default function RegisterProviderPage() {
  const { registerProvider, authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: '',
    email: '',
    phone: '',
    providerType: PROVIDER_TYPES[0],
    city: 'Namakkal',
    categoryIds: ['water-supply'],
    serviceAreas: ['Namakkal'],
    docs: [],
  });

  const toggleCategory = (id) => {
    setForm((prev) => ({
      ...prev,
      categoryIds: prev.categoryIds.includes(id)
        ? prev.categoryIds.filter((c) => c !== id)
        : [...prev.categoryIds, id],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.businessName.trim() || !form.email.trim()) {
      toast.error('Incomplete form', 'Please provide your business name and email.');
      return;
    }
    try {
      await registerProvider(form);
      toast.success('Provider registered', 'Your onboarding application is now Pending document review.');
      navigate('/provider', { replace: true });
    } catch (err) {
      toast.error('Registration failed', err.message);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Badge variant="aqua" className="mb-2">Provider Onboarding</Badge>
        <h1 className="text-2xl font-display font-black text-ink">Register Your Water Business</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Create your provider profile, select service categories, and submit compliance documents.
        </p>
      </div>

      <div className="mb-6">
        <Stepper steps={STEPS} currentStep={step} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 0 && (
          <div className="space-y-4">
            <Input
              label="Business / Company Name"
              required
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              placeholder="e.g. Cauvery Pure Tankers"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Business Email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="ops@yourcompany.in"
              />
              <Input
                label="Contact Phone"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Provider Type"
                value={form.providerType}
                onChange={(e) => setForm({ ...form, providerType: e.target.value })}
                options={PROVIDER_TYPES.map((t) => ({ value: t, label: t }))}
              />
              <Select
                label="Headquarters City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value, serviceAreas: [e.target.value] })}
                options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-ink">Select Service Categories</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SERVICE_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="p-2.5 rounded-card border border-surface-border bg-surface-muted/40"
                >
                  <Checkbox
                    label={`${cat.shortName} (${cat.commissionRange})`}
                    checked={form.categoryIds.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <ComplianceBanner variant="info" title="Merit-Based Verification">
              {COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}
            </ComplianceBanner>
            <FileUpload
              label="Upload Business Registration, FSSAI / Rig Permit, or ID Proof (Simulated)"
              multiple
              onFilesSelected={(files) => setForm({ ...form, docs: files.map((f) => f.name) })}
            />
            {form.docs.length > 0 && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                Selected: {form.docs.join(', ')}
              </p>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-surface-border">
          {step > 0 ? (
            <Button type="button" variant="outline" onClick={() => setStep(step - 1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back
            </Button>
          ) : (
            <Link to="/login" className="text-xs text-ink-secondary hover:text-ink">
              Already registered? Sign In
            </Link>
          )}

          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={() => setStep(step + 1)} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Continue
            </Button>
          ) : (
            <Button type="submit" loading={authLoading} leftIcon={<CheckCircle2 className="w-4 h-4" />}>
              Complete Registration
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
