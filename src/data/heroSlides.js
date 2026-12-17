import heroStoreImg from '../assets/images/hero-store.jpg';
import heroConsultationImg from '../assets/images/hero-consultation.jpg';
import heroAcademyImg from '../assets/images/hero-academy.jpg';
import { PLACEHOLDER_ROUTES } from './navigation';

/**
 * Exact three-slide Hero Slider data in required order:
 * 1. Veterinary Store - Shop Now
 * 2. Veterinary Consultation - Book a Consultation
 * 3. Learning & Development - Explore Courses
 */
export const HERO_SLIDES = [
  {
    id: 'veterinary-store',
    badge: 'المتجر البيطري',
    headline: 'كل ما يحتاجه حيوانك الأليف في مكان واحد',
    description:
      'استكشف الأدوية البيطرية، المستلزمات الطبية، التغذية المتوازنة، ومنتجات العناية بالحيوانات عبر متجرنا البيطري.',
    ctaLabel: 'تسوّق الآن',
    ctaHref: PLACEHOLDER_ROUTES.store,
    fallbackSectionId: 'store-categories',
    image: heroStoreImg,
    imageAlt: 'منتجات ومستلزمات العناية البيطرية وأغذية الحيوانات الأليفة في استوديو مشرق',
    accentTheme: 'teal',
  },
  {
    id: 'veterinary-consultation',
    badge: 'استشارات بيطرية',
    headline: 'رعاية أفضل تبدأ باستشارة بيطرية',
    description:
      'تواصل مع أطباء بيطريين مختصين واحصل على إرشادات مهنية موثوقة تناسب احتياجات حيوانك الأليف.',
    ctaLabel: 'احجز استشارة',
    ctaHref: PLACEHOLDER_ROUTES.bookConsultation,
    fallbackSectionId: 'main-services',
    image: heroConsultationImg,
    imageAlt: 'طبيب بيطري يفحص كلباً وقطة بعناية داخل عيادة بيطرية حديثة',
    accentTheme: 'emerald',
  },
  {
    id: 'learning-development',
    badge: 'الأكاديمية والتدريب',
    headline: 'تعلّم وطوّر مهاراتك مع فيت آيكون',
    description:
      'اكتشف دورات تدريبية متخصصة ومحتوى تعليمياً بيطرياً للأطباء البيطريين والمهتمين بالمجال البيطري.',
    ctaLabel: 'استكشف الدورات',
    ctaHref: PLACEHOLDER_ROUTES.courses,
    fallbackSectionId: 'academy-banner',
    image: heroAcademyImg,
    imageAlt: 'طبيب بيطري يدرس محتوى تعليمياً ورسوماً تشريحية بيطرية عبر الحاسوب والجهاز اللوحي',
    accentTheme: 'deep-teal',
  },
];
