import { PLACEHOLDER_ROUTES } from './navigation';

/**
 * Section 5: Four Main Service Cards
 * Supporting colors strictly follow Section 5 of the brief:
 * 1. Veterinary Store -> green/teal
 * 2. News & Reports -> blue
 * 3. Learning & Development -> soft orange
 * 4. Veterinary Consultations -> warm complementary amber/gold
 */
export const MAIN_SERVICES = [
  {
    id: 'main-store',
    title: 'المتجر البيطري',
    description: 'الأدوية، المستلزمات الطبية، الأغذية، ومنتجات العناية بالحيوانات.',
    ctaLabel: 'تسوّق الآن',
    href: PLACEHOLDER_ROUTES.store,
    iconName: 'ShoppingBag',
    colorTheme: 'teal',
  },
  {
    id: 'main-news',
    title: 'الأخبار والتقارير',
    description: 'أحدث الأخبار والمعلومات والتقارير المتخصصة من القطاع البيطري.',
    ctaLabel: 'اقرأ الأخبار',
    href: PLACEHOLDER_ROUTES.news,
    iconName: 'Newspaper',
    colorTheme: 'blue',
  },
  {
    id: 'main-learning',
    title: 'التعلم والتطوير',
    description: 'محتوى تعليمي موثوق ودورات تدريبية متخصصة في المجال البيطري.',
    ctaLabel: 'ابدأ التعلم',
    href: PLACEHOLDER_ROUTES.courses,
    iconName: 'GraduationCap',
    colorTheme: 'orange',
  },
  {
    id: 'main-consultations',
    title: 'الاستشارات البيطرية',
    description: 'تواصل مباشرة مع الأطباء البيطريين واحجز استشارتك بسهولة.',
    ctaLabel: 'احجز الآن',
    href: PLACEHOLDER_ROUTES.bookConsultation,
    iconName: 'Stethoscope',
    colorTheme: 'amber',
  },
];

/**
 * Section 7: Overview of Platform Services
 */
export const PLATFORM_SERVICES = [
  {
    id: 'contact-vet',
    title: 'تواصل مع طبيب بيطري',
    description: 'إرشاد واستشارة بيطرية مباشرة لمتابعة صحة حيوانك.',
    href: PLACEHOLDER_ROUTES.serviceContactVet,
    iconName: 'MessageSquareHeart',
  },
  {
    id: 'vet-pharmacy',
    title: 'الصيدلية البيطرية',
    description: 'أدوية وعلاجات بيطرية مصنّفة بدقة وفق احتياج كل حالة.',
    href: PLACEHOLDER_ROUTES.servicePharmacy,
    iconName: 'Pill',
  },
  {
    id: 'learn-with-vet',
    title: 'تعلّم مع طبيب بيطري',
    description: 'شروحات تطبيقية ومحتوى معرفي بإشراف مختصين.',
    href: PLACEHOLDER_ROUTES.serviceLearnVet,
    iconName: 'BookOpenCheck',
  },
  {
    id: 'podcast',
    title: 'البودكاست',
    description: 'حلقات صوتية تناقش موضوعات الرعاية والطب البيطري.',
    href: PLACEHOLDER_ROUTES.servicePodcast,
    iconName: 'Mic',
  },
  {
    id: 'news-reports',
    title: 'الأخبار والتقارير',
    description: 'مستجدات القطاع البيطري والأبحاث والتقارير الدورية.',
    href: PLACEHOLDER_ROUTES.news,
    iconName: 'FileText',
  },
  {
    id: 'job-opportunities',
    title: 'فرص العمل',
    description: 'بوابة الوظائف للكوادر البيطرية والعيادات والمزارع.',
    href: PLACEHOLDER_ROUTES.serviceJobs,
    iconName: 'BriefcaseMedical',
  },
];
