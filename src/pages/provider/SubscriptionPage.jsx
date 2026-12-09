import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { marketplaceService } from '../../services/marketplaceService';
import { COMPLIANCE_NOTICES } from '../../utils/constants';
import { Badge, Button, Card, Spinner } from '../../components/ui';
import { ComplianceBanner } from '../../components/feedback/ComplianceBanner';

export default function SubscriptionPage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    marketplaceService
      .getPlansAndPricing()
      .then((d) => setPlans(d.providerPlans))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectPlan = async (plan) => {
    await updateUser({ plan: `${plan.name} (${plan.priceLabel})` });
    toast.success('Plan updated', `Switched to ${plan.name} (simulated).`);
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-black text-ink">Provider Subscription</h1>
          <p className="text-sm text-ink-secondary">Current plan: <strong>{user?.plan || 'Free Plan (₹0)'}</strong></p>
        </div>
      </div>

      <ComplianceBanner variant="info" title="Verification Independence">
        {COMPLIANCE_NOTICES.VERIFICATION_NOT_PAID}
      </ComplianceBanner>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {plans.map((plan) => {
          const isCurrent = (user?.plan || '').includes(plan.name);
          return (
            <Card key={plan.id} className={`flex flex-col ${plan.popular ? 'border-aqua-500' : ''}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="text-base font-display font-bold text-ink">{plan.name}</h2>
                {plan.badge && <Badge variant={plan.popular ? 'aqua' : 'neutral'}>{plan.badge}</Badge>}
              </div>
              <p className="text-xl font-display font-black text-ink mb-2">{plan.priceLabel}</p>
              <p className="text-xs text-ink-secondary mb-4">{plan.description}</p>
              <ul className="space-y-1.5 text-xs text-ink-secondary flex-1 mb-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-aqua-500 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                size="sm"
                variant={isCurrent ? 'outline' : 'primary'}
                disabled={isCurrent}
                onClick={() => handleSelectPlan(plan)}
              >
                {isCurrent ? 'Current Plan' : 'Switch Plan'}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
