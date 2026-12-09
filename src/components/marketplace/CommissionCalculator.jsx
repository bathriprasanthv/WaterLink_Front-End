import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { calculateCommission } from '../../utils/commissionCalculator';
import { COMMISSION_SCHEDULE } from '../../utils/constants';
import { formatINR } from '../../utils/formatters';
import { Badge, Card, Input, Select } from '../ui';

export function CommissionCalculator({ initialAmount = 50000, initialCategory = 'borewell' }) {
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [amount, setAmount] = useState(String(initialAmount));
  const [customRate, setCustomRate] = useState('6');

  const handleCategoryChange = (catId) => {
    setSelectedCat(catId);
    const match = COMMISSION_SCHEDULE.find((c) => c.id === catId);
    if (match) setCustomRate(String(match.defaultRate));
  };

  const activeCategory = COMMISSION_SCHEDULE.find((c) => c.id === selectedCat);
  const result = calculateCommission(amount, customRate);

  return (
    <Card className="border-aqua-200 dark:border-aqua-800/60">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-aqua-900/40 text-aqua-600 dark:text-aqua-300 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-display font-bold text-ink">
              Transparent Commission Calculator
            </h3>
            <p className="text-xs text-ink-secondary">
              Preview exact platform fee and provider settlement before confirming any booking.
            </p>
          </div>
        </div>
        <Badge variant="aqua">Zero Hidden Fees</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Service Category"
          value={selectedCat}
          onChange={(e) => handleCategoryChange(e.target.value)}
          options={COMMISSION_SCHEDULE.map((c) => ({
            value: c.id,
            label: `${c.category} (${c.minRate}–${c.maxRate}%)`,
          }))}
          placeholder=""
        />
        <Input
          label="Booking Value (₹)"
          type="number"
          min="100"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          hint="Blueprint example: ₹50,000"
        />
        <Input
          label="Agreed Commission (%)"
          type="number"
          min="1"
          max="25"
          step="0.5"
          value={customRate}
          onChange={(e) => setCustomRate(e.target.value)}
          hint={
            activeCategory
              ? `Proposed range: ${activeCategory.minRate}%–${activeCategory.maxRate}%`
              : 'Custom rate'
          }
        />
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-card bg-surface-muted/70 p-4 border border-surface-border">
          <p className="text-xs text-ink-muted">Booking Value</p>
          <p className="text-xl font-display font-bold text-ink mt-1">
            {formatINR(result.bookingValue)}
          </p>
        </div>
        <div className="rounded-card bg-navy-50 dark:bg-navy-900/50 p-4 border border-navy-200 dark:border-navy-700">
          <p className="text-xs text-ink-muted">
            WaterLink Commission ({result.commissionRate}%)
          </p>
          <p className="text-xl font-display font-bold text-navy-900 dark:text-aqua-300 mt-1">
            {formatINR(result.platformCommission)}
          </p>
        </div>
        <div className="rounded-card bg-aqua-50 dark:bg-aqua-950/50 p-4 border border-aqua-200 dark:border-aqua-800">
          <p className="text-xs text-ink-muted">Provider Settlement (Before Adjustments)</p>
          <p className="text-xl font-display font-bold text-aqua-700 dark:text-aqua-300 mt-1">
            {formatINR(result.providerSettlement)}
          </p>
        </div>
      </div>
    </Card>
  );
}
