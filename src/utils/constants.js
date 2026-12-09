export const APP_NAME = 'WaterLink';
export const APP_TAGLINE = 'One Platform. Every Water Need.';

export const ROLES = {
  VISITOR: 'visitor',
  CUSTOMER: 'customer',
  BUSINESS: 'business',
  PROVIDER: 'provider',
  ADMIN: 'admin',
};

export const TAMIL_NADU_CITIES = [
  { name: 'Namakkal', district: 'Namakkal', pincodePrefix: '637', areas: ['Namakkal Town', 'Paramathi Road', 'Mohanur Road', 'Rasipuram'] },
  { name: 'Tiruchengode', district: 'Namakkal', pincodePrefix: '637', areas: ['Tiruchengode Town', 'Sankari Road', 'Erode Road', 'KSR Kalvi Nagar'] },
  { name: 'Salem', district: 'Salem', pincodePrefix: '636', areas: ['Fairlands', 'Hasthampatti', 'Shevapet', 'Ammapet', 'Omalur'] },
  { name: 'Coimbatore', district: 'Coimbatore', pincodePrefix: '641', areas: ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saravanampatti', 'Singanallur'] },
  { name: 'Erode', district: 'Erode', pincodePrefix: '638', areas: ['Perundurai Road', 'Brough Road', 'Veerappanchatram', 'Gobichettipalayam'] },
  { name: 'Chennai', district: 'Chennai', pincodePrefix: '600', areas: ['Velachery', 'Adyar', 'Anna Nagar', 'OMR Sholinganallur', 'Ambattur'] },
];

export const CUSTOMER_TYPES = [
  { id: 'individual', label: 'Individual', description: 'Personal home or single-user water needs' },
  { id: 'household', label: 'Household', description: 'Family home tanker, RO, plumbing & tank cleaning' },
  { id: 'apartment', label: 'Apartment association', description: 'Gated communities, bulk tankers & STP maintenance' },
  { id: 'business', label: 'Business', description: 'Hotels, restaurants, offices & retail establishments' },
  { id: 'industry', label: 'Industry', description: 'Factories, ETP/STP plants & bulk industrial supply' },
  { id: 'construction', label: 'Construction company', description: 'Site water supply, borewells & temporary infrastructure' },
  { id: 'agriculture', label: 'Agricultural business', description: 'Farms, borewell drilling, pumps & irrigation systems' },
  { id: 'institution', label: 'Institution', description: 'Schools, colleges, hospitals & institutional facilities' },
];

export const PROVIDER_TYPES = [
  'Water tanker operators',
  'Bulk water suppliers',
  'Drinking-water suppliers',
  'Borewell drilling companies',
  'Borewell technicians',
  'Independent plumbers',
  'Industrial plumbing contractors',
  'Water motor technicians',
  'Pump and equipment dealers',
  'Water tank cleaning companies',
  'RO service technicians',
  'Water purification businesses',
  'Water-testing laboratories',
  'STP and ETP contractors',
  'Wastewater treatment companies',
  'Rainwater harvesting contractors',
  'Pipeline installation contractors',
  'Water infrastructure companies',
  'Irrigation system providers',
  'Water equipment manufacturers and dealers',
];

export const BOOKING_STATUSES = [
  'Request received',
  'Quotation submitted',
  'Booking confirmed',
  'Provider assigned',
  'Service scheduled',
  'Work started',
  'Service completed',
  'Customer confirmation pending',
  'Closed',
];

export const VERIFICATION_STATUSES = {
  PENDING: 'Pending',
  VERIFIED: 'Verified',
  REJECTED: 'Rejected',
  EXPIRED: 'Expired',
  SUSPENDED: 'Suspended',
};

export const WATER_TYPES = [
  {
    id: 'drinking-tanker',
    label: 'Drinking Water (Potable Tanker)',
    potable: true,
    note: 'Intended for human consumption/cooking. Verify supplier FSSAI/source details.',
  },
  {
    id: 'ro-water',
    label: 'RO / Packaged Drinking Water',
    potable: true,
    note: 'Treated potable water (jars, cans, or bulk RO supply).',
  },
  {
    id: 'domestic-use',
    label: 'Domestic-Use Water (Non-Potable)',
    potable: false,
    note: 'For bathing, washing, gardening and household utilities only — not for drinking.',
  },
  {
    id: 'borewell-water',
    label: 'Borewell Water (Non-Potable)',
    potable: false,
    note: 'Raw groundwater for general utility, construction, or landscaping.',
  },
  {
    id: 'construction-water',
    label: 'Construction-Site Water (Non-Potable)',
    potable: false,
    note: 'Bulk curing and construction usage.',
  },
  {
    id: 'industrial-water',
    label: 'Industrial Process Water (Non-Potable)',
    potable: false,
    note: 'Cooling, manufacturing, and industrial process requirements.',
  },
  {
    id: 'agricultural-water',
    label: 'Agricultural Water (Non-Potable)',
    potable: false,
    note: 'Irrigation and farm supply.',
  },
];

export const COMMISSION_SCHEDULE = [
  { id: 'water-supply', category: 'Water tanker delivery', minRate: 5, maxRate: 8, defaultRate: 6 },
  { id: 'borewell', category: 'Borewell drilling', minRate: 5, maxRate: 8, defaultRate: 6 },
  { id: 'plumbing', category: 'Plumbing services', minRate: 8, maxRate: 12, defaultRate: 10 },
  { id: 'tank-services', category: 'Water tank cleaning', minRate: 8, maxRate: 12, defaultRate: 10 },
  { id: 'purification', category: 'RO installation and repair', minRate: 8, maxRate: 12, defaultRate: 10 },
  { id: 'testing', category: 'Water testing', minRate: 8, maxRate: 10, defaultRate: 9 },
  { id: 'pumps-equipment', category: 'Pumps and motor services', minRate: 5, maxRate: 10, defaultRate: 7 },
  { id: 'treatment', category: 'STP and ETP maintenance', minRate: 3, maxRate: 7, defaultRate: 5 },
  { id: 'infrastructure', category: 'Industrial water contracts', minRate: 2, maxRate: 5, defaultRate: 4 },
  { id: 'conservation', category: 'Conservation & rainwater systems', minRate: 5, maxRate: 8, defaultRate: 6 },
  { id: 'additional', category: 'Equipment & additional services', minRate: 3, maxRate: 8, defaultRate: 6 },
];

export const COMPLIANCE_NOTICES = {
  POTABLE_VS_NON_POTABLE:
    'Water intended for drinking (potable) is strictly distinguished from non-potable water. Confirm water type before booking.',
  NO_SAFETY_CLAIM:
    'WaterLink does not certify or claim that any water source is safe for drinking. Quality reports must be issued by appropriately qualified testing laboratories.',
  VERIFICATION_NOT_PAID:
    'Verification badges are earned solely through document and compliance review. Paid subscriptions never purchase or accelerate verification.',
  COMMISSION_TRANSPARENCY:
    'All platform commissions, service charges, and taxes are disclosed transparently prior to booking confirmation.',
  SIMULATED_PLATFORM:
    'Demo Environment: Authentication, payments, SMS/email alerts, maps, and document checks are simulated in this frontend preview.',
};
