/**
 * Navigation & Route Manifest for Vet Icon Homepage
 *
 * All destinations below use clearly documented placeholder paths because no
 * backend or multi-page router configuration was provided with the brief.
 * Replace `href` values with verified production routes when integrating.
 */

export const PLACEHOLDER_ROUTES = {
  home: '/',
  store: '/store',
  consultations: '/consultations',
  bookConsultation: '/consultations/book',
  services: '/services',
  academy: '/academy',
  courses: '/academy/courses',
  news: '/news',
  about: '/about',
  login: '/login',
  cart: '/cart',
  providerJoin: '/providers/join',
  privacy: '/privacy-policy',
  terms: '/terms',
  contact: '/contact',
  serviceContactVet: '/services/contact-veterinarian',
  servicePharmacy: '/services/veterinary-pharmacy',
  serviceLearnVet: '/services/learn-with-veterinarian',
  servicePodcast: '/services/podcast',
  serviceJobs: '/services/jobs',
  animalCategory: (slug) => `/animals/${slug}`,
  storeCategory: (slug) => `/store/category/${slug}`,
  productDetail: (slug) => `/store/product/${slug}`,
};

export const HEADER_NAV_LINKS = [
  { id: 'home', label: 'الرئيسية', href: PLACEHOLDER_ROUTES.home, sectionId: 'top', isPlaceholder: false },
  { id: 'store', label: 'المتجر البيطري', href: PLACEHOLDER_ROUTES.store, sectionId: 'store-categories', isPlaceholder: true },
  { id: 'services', label: 'الخدمات', href: PLACEHOLDER_ROUTES.services, sectionId: 'services-overview', isPlaceholder: true },
  { id: 'academy', label: 'التعلم والتطوير', href: PLACEHOLDER_ROUTES.academy, sectionId: 'academy-banner', isPlaceholder: true },
  { id: 'news', label: 'الأخبار والتقارير', href: PLACEHOLDER_ROUTES.news, sectionId: 'main-services', isPlaceholder: true },
  { id: 'about', label: 'عن المنصة', href: PLACEHOLDER_ROUTES.about, sectionId: 'footer', isPlaceholder: true },
];

export const FOOTER_SERVICE_LINKS = [
  { label: 'المتجر البيطري', href: PLACEHOLDER_ROUTES.store },
  { label: 'الاستشارات البيطرية', href: PLACEHOLDER_ROUTES.bookConsultation },
  { label: 'أكاديمية فيت آيكون', href: PLACEHOLDER_ROUTES.courses },
  { label: 'الأخبار والتقارير', href: PLACEHOLDER_ROUTES.news },
  { label: 'انضم كمقدم خدمة', href: PLACEHOLDER_ROUTES.providerJoin },
];

export const FOOTER_IMPORTANT_LINKS = [
  { label: 'عن المنصة', href: PLACEHOLDER_ROUTES.about },
  { label: 'سياسة الخصوصية', href: PLACEHOLDER_ROUTES.privacy },
  { label: 'الشروط والأحكام', href: PLACEHOLDER_ROUTES.terms },
  { label: 'تواصل معنا', href: PLACEHOLDER_ROUTES.contact },
];
