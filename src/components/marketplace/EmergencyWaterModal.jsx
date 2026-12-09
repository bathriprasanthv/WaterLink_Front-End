import { useState } from 'react';
import { AlertCircle, Droplets, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { requestService } from '../../services/requestService';
import { COMPLIANCE_NOTICES, TAMIL_NADU_CITIES } from '../../utils/constants';
import { isIndianPhone, isRequired, validateForm } from '../../utils/validators';
import { ComplianceBanner } from '../feedback/ComplianceBanner';
import { Button, Input, Modal, Select } from '../ui';

export function EmergencyWaterModal({ open, onClose }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [form, setForm] = useState({
    waterPotability: 'potable',
    quantityLitres: '6,000 Litres',
    city: user?.city || 'Namakkal',
    address: '',
    phone: user?.phone || '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm(form, {
      waterPotability: [(v) => (!isRequired(v) ? 'Select potable or non-potable water' : '')],
      city: [(v) => (!isRequired(v) ? 'Select your city' : '')],
      address: [(v) => (!isRequired(v) ? 'Delivery address is required' : '')],
      phone: [(v) => (!isIndianPhone(v) ? 'Enter a valid 10-digit Indian mobile number' : '')],
    });
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      const created = await requestService.createRequest({
        customerId: user?.id || 'user-cust-1',
        customerName: user?.name || 'Guest Emergency Request',
        categoryId: 'water-supply',
        categoryName: 'Water Supply Services',
        serviceName: 'Emergency water delivery',
        city: form.city,
        address: form.address,
        preferredDate: new Date().toISOString().slice(0, 10),
        preferredTime: 'Immediate (Within 2 Hours)',
        isEmergency: true,
        details: {
          waterPotability: form.waterPotability,
          waterTypeLabel:
            form.waterPotability === 'potable'
              ? 'Drinking Water (Potable Tanker)'
              : 'Domestic/Utility Water (Non-Potable)',
          quantityLitres: form.quantityLitres,
          intendedUsage: 'Emergency water delivery',
          contactPhone: form.phone,
        },
      });
      toast.success(
        `Emergency Request ${created.id} Dispatched`,
        `Simulated alert sent to available tanker operators in ${form.city}.`
      );
      onClose?.();
      if (isAuthenticated && (user?.role === 'customer' || user?.role === 'business')) {
        navigate(`/customer/requests/${created.id}`);
      } else {
        navigate(`/providers?category=water-supply&city=${encodeURIComponent(form.city)}`);
      }
    } catch (err) {
      toast.error('Request failed', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Emergency Water Dispatch — Need Water Now"
      description="Priority tanker request routed to available Water Supply operators in Tamil Nadu."
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <ComplianceBanner variant="warning" title="Potable vs Non-Potable Distinction">
          {COMPLIANCE_NOTICES.POTABLE_VS_NON_POTABLE}
        </ComplianceBanner>

        <div>
          <p className="text-sm font-medium text-ink mb-2">
            Water Type Required <span className="text-red-500">*</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, waterPotability: 'potable' }))}
              className={`p-3.5 rounded-card border text-left transition-all ${
                form.waterPotability === 'potable'
                  ? 'border-aqua-500 bg-aqua-50 dark:bg-aqua-950/50 ring-2 ring-aqua-500/20'
                  : 'border-surface-border hover:bg-surface-muted'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-ink">
                <Droplets className="w-4 h-4 text-aqua-600" />
                Potable (Drinking)
              </div>
              <p className="text-xs text-ink-muted mt-1">
                Dedicated food-grade/SS drinking or RO water tanker.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, waterPotability: 'non-potable' }))}
              className={`p-3.5 rounded-card border text-left transition-all ${
                form.waterPotability === 'non-potable'
                  ? 'border-navy-600 bg-navy-50 dark:bg-navy-900/50 ring-2 ring-navy-500/20'
                  : 'border-surface-border hover:bg-surface-muted'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-ink">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Non-Potable Utility
              </div>
              <p className="text-xs text-ink-muted mt-1">
                Domestic wash, borewell, construction, or industrial use only.
              </p>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Tanker Quantity"
            required
            value={form.quantityLitres}
            onChange={(e) => setForm((f) => ({ ...f, quantityLitres: e.target.value }))}
            options={['3,000 Litres', '6,000 Litres', '10,000 Litres', '12,000 Litres', '24,000 Litres']}
            placeholder=""
          />
          <Select
            label="City / Cluster"
            required
            value={form.city}
            error={errors.city}
            onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            options={TAMIL_NADU_CITIES.map((c) => c.name)}
          />
        </div>

        <Input
          label="Delivery Street / Landmark"
          required
          placeholder="e.g., 42/B Paramathi Road, near Bus Stand"
          value={form.address}
          error={errors.address}
          onChange={(e) => {
            setErrors((er) => ({ ...er, address: '' }));
            setForm((f) => ({ ...f, address: e.target.value }));
          }}
        />

        <Input
          label="Contact Mobile Number"
          required
          placeholder="+91 98427 11200"
          value={form.phone}
          error={errors.phone}
          onChange={(e) => {
            setErrors((er) => ({ ...er, phone: '' }));
            setForm((f) => ({ ...f, phone: e.target.value }));
          }}
          hint="Simulated dispatch — no real SMS sent in demo mode."
        />

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="amber"
            loading={submitting}
            leftIcon={<Zap className="w-4 h-4" />}
          >
            Dispatch Emergency Request
          </Button>
        </div>
      </form>
    </Modal>
  );
}
