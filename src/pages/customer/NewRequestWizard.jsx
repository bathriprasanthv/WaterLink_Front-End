import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { getServiceFallbackImage, getServiceImage } from '../../data/serviceImages';
import { requestService } from '../../services/requestService';
import { COMPLIANCE_NOTICES, TAMIL_NADU_CITIES, WATER_TYPES } from '../../utils/constants';
import { Button, Card, Input, MediaImage, Select, Stepper, Textarea } from '../../components/ui';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';
import { ServiceCard } from '../../components/marketplace/ServiceCard';

const STEPS = ['Service & Water Type', 'Location & Schedule', 'Review & Submit'];

export default function NewRequestWizard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || SERVICE_CATEGORIES[0].id;
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    categoryId: initialCat,
    serviceName: SERVICE_CATEGORIES.find((c) => c.id === initialCat)?.services?.[0] || 'Drinking-water tanker supply',
    waterPotability: WATER_TYPES[0].id,
    quantityLitres: '12,000 Litres',
    city: user?.city || 'Namakkal',
    address: '',
    preferredDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    preferredTime: '09:00 AM - 12:00 PM',
    notes: '',
  });

  const selectedCategory = SERVICE_CATEGORIES.find((c) => c.id === form.categoryId) || SERVICE_CATEGORIES[0];
  const selectedWaterType = WATER_TYPES.find((w) => w.id === form.waterPotability);

  const handleCategoryChange = (categoryId) => {
    const cat = SERVICE_CATEGORIES.find((c) => c.id === categoryId) || SERVICE_CATEGORIES[0];
    setForm((prev) => ({
      ...prev,
      categoryId,
      serviceName: cat.services?.[0] || cat.name,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.address.trim()) {
      toast.error('Address required', 'Please enter your delivery or site address.');
      setStep(1);
      return;
    }
    setSubmitting(true);
    try {
      const created = await requestService.createRequest({
        customerId: user?.id,
        customerName: user?.name,
        categoryId: selectedCategory.id,
        categoryName: selectedCategory.name,
        serviceName: form.serviceName,
        city: form.city,
        address: form.address,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        details: {
          waterPotability: selectedWaterType?.potable ? 'Potable (Drinking)' : 'Non-Potable',
          waterTypeLabel: selectedWaterType?.label,
          quantityLitres: form.quantityLitres,
          notes: form.notes,
        },
      });
      toast.success('Request submitted', `Request ${created.id} is now open for provider quotes.`);
      navigate(`/customer/requests/${created.id}`);
    } catch (err) {
      toast.error('Failed to submit', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-black text-ink">New Water Service Request</h1>
        <p className="text-sm text-ink-secondary">
          Describe your requirement once to receive comparable quotes from verified providers.
        </p>
      </div>

      <Stepper steps={STEPS} currentStep={step} />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <p className="block text-sm font-medium text-ink mb-2">Choose Service Category</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const active = form.categoryId === cat.id;
                    return (
                      <ServiceCard
                        key={cat.id}
                        category={cat}
                        variant="selectable"
                        selected={active}
                        onSelect={() => handleCategoryChange(cat.id)}
                      />
                    );
                  })}
                </div>
              </div>
              <Select
                label="Specific Service"
                value={form.serviceName}
                onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
                options={(selectedCategory.services || [selectedCategory.name]).map((s) => ({ value: s, label: s }))}
              />
              <Select
                label="Water Type (Potable vs Non-Potable)"
                value={form.waterPotability}
                onChange={(e) => setForm({ ...form, waterPotability: e.target.value })}
                options={WATER_TYPES.map((w) => ({ value: w.id, label: w.label }))}
              />
              {selectedWaterType && (
                <ComplianceBanner variant={selectedWaterType.potable ? 'info' : 'warning'} title="Water Type Notice">
                  {selectedWaterType.note} {COMPLIANCE_NOTICES.NO_SAFETY_CLAIM}
                </ComplianceBanner>
              )}
              <Input
                label="Estimated Quantity / Scope"
                value={form.quantityLitres}
                onChange={(e) => setForm({ ...form, quantityLitres: e.target.value })}
                placeholder="e.g. 12,000 Litres / 450 ft Borewell / 1000L Sump Cleaning"
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  options={TAMIL_NADU_CITIES.map((c) => ({ value: c.name, label: c.name }))}
                />
                <Input
                  label="Preferred Date"
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                />
              </div>
              <Input
                label="Preferred Time Slot"
                value={form.preferredTime}
                onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                placeholder="09:00 AM - 12:00 PM"
              />
              <Textarea
                label="Site / Delivery Address"
                required
                rows={3}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Door No, Street, Landmark, Pincode"
              />
              <Textarea
                label="Additional Notes (Optional)"
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Road width for tanker access, sump depth, etc."
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 text-sm">
              <h2 className="text-base font-display font-bold text-ink">Confirm Request Summary</h2>
              <div className="rounded-card border border-surface-border bg-surface-muted/50 p-4 space-y-2">
                <div className="flex justify-between"><span className="text-ink-muted">Category</span><span className="font-semibold text-ink">{selectedCategory.name}</span></div>
                <div className="flex justify-between"><span className="text-ink-muted">Service</span><span className="font-semibold text-ink">{form.serviceName}</span></div>
                <div className="flex justify-between"><span className="text-ink-muted">Water Type</span><span className="font-semibold text-ink">{selectedWaterType?.label}</span></div>
                <div className="flex justify-between"><span className="text-ink-muted">Quantity / Scope</span><span className="font-semibold text-ink">{form.quantityLitres}</span></div>
                <div className="flex justify-between"><span className="text-ink-muted">City &amp; Date</span><span className="font-semibold text-ink">{form.city} · {form.preferredDate}</span></div>
                <div className="pt-2 border-t border-surface-border">
                  <span className="text-ink-muted block text-xs">Address</span>
                  <span className="text-ink">{form.address}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-surface-border">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
            ) : (
              <span />
            )}

            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={() => setStep(step + 1)} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Continue
              </Button>
            ) : (
              <Button type="submit" loading={submitting} leftIcon={<CheckCircle2 className="w-4 h-4" />}>
                Submit Service Request
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
