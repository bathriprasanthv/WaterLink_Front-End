import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { requestService } from '../../services/requestService';
import { calculateCommission } from '../../utils/commissionCalculator';
import { COMMISSION_SCHEDULE } from '../../utils/constants';
import { formatINR } from '../../utils/formatters';
import { Badge, Breadcrumbs, Button, Card, ErrorState, Input, Spinner, Textarea } from '../../components/ui';

export default function SubmitQuotationPage() {
  const { requestId } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    price: '2800',
    additionalCharges: '0',
    estimatedTime: 'Same day (2-3 hours)',
    notes: '',
  });

  useEffect(() => {
    requestService
      .getRequestById(requestId)
      .then((res) => setRequest(res.request))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [requestId]);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !request) {
    return <ErrorState title="Enquiry not found" message={error || 'Unable to load request.'} />;
  }

  const schedule = COMMISSION_SCHEDULE.find((c) => c.id === request.categoryId);
  const rate = schedule?.defaultRate ?? 6;
  const total = Number(form.price || 0) + Number(form.additionalCharges || 0);
  const calc = calculateCommission(total, rate);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await requestService.submitQuote({
        requestId: request.id,
        providerId: user?.providerId || user?.id,
        providerName: user?.name,
        price: Number(form.price),
        additionalCharges: Number(form.additionalCharges || 0),
        estimatedTime: form.estimatedTime,
        notes: form.notes,
        waterPotability: request.details?.waterPotability,
      });
      toast.success('Quotation submitted', 'Customer can now review and accept your quote.');
      navigate('/provider/enquiries');
    } catch (err) {
      toast.error('Submission failed', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Enquiries', href: '/provider/enquiries' },
          { label: request.id },
        ]}
      />

      <Card>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono text-ink-muted">{request.id}</span>
          <Badge variant="aqua">{request.categoryName}</Badge>
        </div>
        <h1 className="text-xl font-display font-black text-ink">{request.serviceName}</h1>
        <p className="text-sm text-ink-secondary mt-1">
          {request.customerName} · {request.city} · {request.preferredDate} ({request.preferredTime})
        </p>
        <p className="text-xs text-ink-muted mt-1">{request.address}</p>
      </Card>

      <Card>
        <h2 className="text-base font-display font-bold text-ink mb-4">Your Quotation</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Base Service Price (INR)"
              type="number"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <Input
              label="Additional / Transport Charges (INR)"
              type="number"
              value={form.additionalCharges}
              onChange={(e) => setForm({ ...form, additionalCharges: e.target.value })}
            />
          </div>
          <Input
            label="Estimated Delivery / Completion Time"
            required
            value={form.estimatedTime}
            onChange={(e) => setForm({ ...form, estimatedTime: e.target.value })}
          />
          <Textarea
            label="Quotation Notes & Inclusions"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Mention tanker capacity, source details, warranty, or materials included..."
          />

          <div className="rounded-card bg-surface-muted/60 border border-surface-border p-4 text-xs space-y-1.5">
            <div className="flex justify-between"><span className="text-ink-secondary">Customer Total</span><strong className="text-ink">{formatINR(calc.grossAmount)}</strong></div>
            <div className="flex justify-between"><span className="text-ink-secondary">Platform Commission ({rate}%)</span><span className="text-ink">{formatINR(calc.commissionAmount)}</span></div>
            <div className="flex justify-between pt-1.5 border-t border-surface-border"><span className="font-semibold text-ink">Your Net Settlement</span><strong className="text-aqua-600 dark:text-aqua-400">{formatINR(calc.providerNet)}</strong></div>
          </div>

          <Button type="submit" loading={submitting} leftIcon={<Send className="w-4 h-4" />}>
            Submit Quotation
          </Button>
        </form>
      </Card>
    </div>
  );
}
