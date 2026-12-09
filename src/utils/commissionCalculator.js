/**
 * Calculates transparent WaterLink transaction commission and provider net settlement.
 * Default blueprint example: ₹50,000 × 6% = ₹3,000 platform commission, ₹47,000 provider settlement.
 */
export function calculateCommission(bookingValue, commissionRatePercent = 6, additionalFees = 0) {
  const gross = Math.max(0, Number(bookingValue) || 0);
  const extra = Math.max(0, Number(additionalFees) || 0);
  const totalCustomerPayable = gross + extra;
  const rate = Math.min(100, Math.max(0, Number(commissionRatePercent) || 0));
  const platformCommission = Math.round((gross * rate) / 100);
  const providerSettlement = Math.max(0, totalCustomerPayable - platformCommission);

  return {
    bookingValue: gross,
    additionalFees: extra,
    totalCustomerPayable,
    commissionRate: rate,
    platformCommission,
    providerSettlement,
  };
}
