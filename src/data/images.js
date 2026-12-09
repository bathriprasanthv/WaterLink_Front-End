export const SERVICE_IMAGE_MAP = {
  'water-supply': '/images/services/WATER_LORRY.jpg',
  borewell: '/images/services/BOREWAL_SERVICE.jpg',
  plumbing: '/images/services/PLUMBING_SERVICE.jpg',
  'pumps-equipment': '/images/services/PUMP_EQUIPMENT.jpg',
  'tank-services': '/images/services/WATER_TANK_CLEANING.jpg',
  purification: '/images/services/RO_SETVICE.jpg',
  testing: '/images/services/WATER_TESTING.jpg',
  treatment: '/images/services/STP_ETP_SERVICE.jpg',
  conservation: '/images/services/RAIN_WATER_SERVICE.jpg',
  infrastructure: '/images/services/INDUSTRY_SERVICE.jpg',
  additional: '/images/services/additional-services.jpg',
};

export const CATEGORY_FALLBACK_IMAGES = {
  'water-supply': '/images/categories/water-supply.svg',
  borewell: '/images/categories/borewell.svg',
  plumbing: '/images/categories/plumbing.svg',
  'pumps-equipment': '/images/categories/pumps-equipment.svg',
  'tank-services': '/images/categories/tank-services.svg',
  purification: '/images/categories/purification.svg',
  testing: '/images/categories/testing.svg',
  treatment: '/images/categories/treatment.svg',
  conservation: '/images/categories/conservation.svg',
  infrastructure: '/images/categories/infrastructure.svg',
  additional: '/images/categories/additional.svg',
};

export const SITE_IMAGES = {
  heroBg: '/images/services/WATER_LORRY.jpg',
  heroIllustration: '/images/hero/hero-main.svg',
  businessBanner: '/images/banners/business-banner.svg',
  forBusinessHero: '/images/services/INDUSTRY_SERVICE.jpg',
  forProvidersHero: '/images/services/BOREWAL_SERVICE.jpg',
  howItWorksHero: '/images/services/RO_SETVICE.jpg',
  aboutHero: '/images/services/RAIN_WATER_SERVICE.jpg',
  pricingHero: '/images/services/WATER_TESTING.jpg',
  loginPanel: '/images/services/WATER_TANK_CLEANING.jpg',
  registerPanel: '/images/services/PLUMBING_SERVICE.jpg',
  placeholder: '/images/placeholders/water-placeholder.svg',
};

export const MISSING_SERVICE_IMAGES = [
  {
    category: 'Additional Services',
    slug: 'additional',
    suggestedFile: 'public/images/services/additional-services.jpg',
    status: 'Needs upload by user — currently using clean gradient SVG placeholder',
  },
  {
    category: 'Water Treatment & Wastewater',
    slug: 'treatment',
    suggestedFile: 'public/images/services/STP_ETP_SERVICE.jpg',
    status: 'Needs replacement by user — currently CSS cropped to hide third-party watermark ("3D Aqua")',
  },
];

export function getServiceImage(slug) {
  return (
    SERVICE_IMAGE_MAP[slug] ||
    CATEGORY_FALLBACK_IMAGES[slug] ||
    SITE_IMAGES.placeholder
  );
}

export function getServiceFallbackImage(slug) {
  return CATEGORY_FALLBACK_IMAGES[slug] || SITE_IMAGES.placeholder;
}

export function getProviderImage(provider) {
  if (!provider) return SITE_IMAGES.placeholder;
  const categoryPhoto = SERVICE_IMAGE_MAP[provider.primaryCategory];
  if (categoryPhoto && (!provider.image || provider.image.endsWith('.svg'))) {
    return categoryPhoto;
  }
  return provider.image || categoryPhoto || getServiceFallbackImage(provider.primaryCategory);
}
