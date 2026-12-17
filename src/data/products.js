import product1Img from '../assets/images/product-1.svg';
import product2Img from '../assets/images/product-2.svg';
import product3Img from '../assets/images/product-3.svg';
import product4Img from '../assets/images/product-4.svg';
import { PLACEHOLDER_ROUTES } from './navigation';

/**
 * Data Integrity Flag:
 * Because no live backend API is connected yet, sample products are marked
 * with `isSample: true` and `price: null` / `originalPrice: null` so that no
 * fabricated prices, stock quantities, or sales metrics are presented as real.
 *
 * When integrating with your real store API, map backend fields into this shape:
 * {
 *   id: string,
 *   slug: string,
 *   name: string,
 *   category: string,
 *   image: string,
 *   imageAlt: string,
 *   price: number | null,          // Real selling price from API
 *   originalPrice: number | null,  // Real pre-discount price (only if discounted)
 *   currency: string,              // e.g. 'ر.س'
 *   inStock: boolean,              // Real availability status
 *   availabilityLabel: string,
 *   salesCount?: number,           // Required before displaying in Best Sellers
 *   isSample?: boolean,
 * }
 */
export const IS_SAMPLE_CATALOG = true;

export const NEW_ARRIVALS_PRODUCTS = [
  {
    id: 'sample-prod-1',
    slug: 'sample-vet-vitamins',
    name: 'عينة عرض: مكمل فيتامينات بيطري متوازن',
    category: 'الأدوية البيطرية',
    image: product1Img,
    imageAlt: 'نموذج توضيحي لعبوة مكمل فيتامينات بيطري',
    price: null,
    originalPrice: null,
    currency: 'ر.س',
    inStock: true,
    availabilityLabel: 'متوفر (عينة عرض)',
    href: PLACEHOLDER_ROUTES.productDetail('sample-vet-vitamins'),
    isSample: true,
  },
  {
    id: 'sample-prod-2',
    slug: 'sample-pet-nutrition',
    name: 'عينة عرض: تغذية متخصصة للحيوانات الأليفة',
    category: 'الأغذية البيطرية',
    image: product2Img,
    imageAlt: 'نموذج توضيحي لعبوة غذاء بيطري متوازن',
    price: null,
    originalPrice: null,
    currency: 'ر.س',
    inStock: true,
    availabilityLabel: 'متوفر (عينة عرض)',
    href: PLACEHOLDER_ROUTES.productDetail('sample-pet-nutrition'),
    isSample: true,
  },
  {
    id: 'sample-prod-3',
    slug: 'sample-diagnostic-stethoscope',
    name: 'عينة عرض: سماعة فحص بيطرية قياسية',
    category: 'المستلزمات الطبية',
    image: product3Img,
    imageAlt: 'نموذج توضيحي لسماعة فحص بيطرية',
    price: null,
    originalPrice: null,
    currency: 'ر.س',
    inStock: false,
    availabilityLabel: 'غير متوفر حالياً',
    href: PLACEHOLDER_ROUTES.productDetail('sample-diagnostic-stethoscope'),
    isSample: true,
  },
  {
    id: 'sample-prod-4',
    slug: 'sample-care-kit',
    name: 'عينة عرض: عبوة عناية ووقاية بيطرية',
    category: 'الإكسسوارات والعناية',
    image: product4Img,
    imageAlt: 'نموذج توضيحي لعبوة عناية بيطرية',
    price: null,
    originalPrice: null,
    currency: 'ر.س',
    inStock: true,
    availabilityLabel: 'متوفر (عينة عرض)',
    href: PLACEHOLDER_ROUTES.productDetail('sample-care-kit'),
    isSample: true,
  },
];

/**
 * Section 4: Statistics Bar
 * Per brief rules: "Do not invent numbers or statistics. Use only verified
 * values already available in the project. If no reliable statistics exist,
 * omit this section."
 * Keep empty until connected to verified backend analytics.
 *
 * Expected item shape when populated:
 * { id: string, label: string, value: number, suffix?: string, iconName: string }
 */
export const VERIFIED_STATISTICS = [];

/**
 * Section 10: Best Sellers
 * Per brief rules: "If the website has real sales data, display a section titled
 * Best Sellers. Do not label products as best sellers without supporting data."
 * Keep empty until real `salesCount` data is provided by the backend.
 */
export const BEST_SELLERS_PRODUCTS = [];
