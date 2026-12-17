import animalDogsImg from '../assets/images/animal-dogs.svg';
import animalCatsImg from '../assets/images/animal-cats.svg';
import animalPoultryImg from '../assets/images/animal-poultry.svg';
import animalLivestockImg from '../assets/images/animal-livestock.svg';
import animalBirdsImg from '../assets/images/animal-birds.svg';
import animalHorsesImg from '../assets/images/animal-horses.svg';

import storeMedicinesImg from '../assets/images/store-medicines.jpg';
import storeFoodImg from '../assets/images/store-food.jpg';
import storeAccessoriesImg from '../assets/images/store-accessories.svg';
import storeSuppliesImg from '../assets/images/store-supplies.svg';

import { PLACEHOLDER_ROUTES } from './navigation';

/**
 * Section 8: Animal Categories
 * Sample platform taxonomy aligned with brief examples; replace or filter
 * from backend taxonomy API once connected.
 */
export const ANIMAL_CATEGORIES = [
  {
    id: 'dogs',
    slug: 'dogs',
    name: 'الكلاب',
    subtitle: 'عناية وتغذية وإرشادات بيطرية',
    image: animalDogsImg,
    imageAlt: 'تصنيف الكلاب — خدمات ومنتجات بيطرية مخصصة للكلاب',
    href: PLACEHOLDER_ROUTES.animalCategory('dogs'),
  },
  {
    id: 'cats',
    slug: 'cats',
    name: 'القطط',
    subtitle: 'منتجات العناية والوقاية للقطط',
    image: animalCatsImg,
    imageAlt: 'تصنيف القطط — خدمات ومنتجات بيطرية مخصصة للقطط',
    href: PLACEHOLDER_ROUTES.animalCategory('cats'),
  },
  {
    id: 'poultry',
    slug: 'poultry',
    name: 'الدواجن',
    subtitle: 'حلول الرعاية والتربية البيطرية للدواجن',
    image: animalPoultryImg,
    imageAlt: 'تصنيف الدواجن — خدمات ومنتجات بيطرية للدواجن',
    href: PLACEHOLDER_ROUTES.animalCategory('poultry'),
  },
  {
    id: 'livestock',
    slug: 'livestock',
    name: 'المواشي',
    subtitle: 'متابعة صحة القطيع والمكملات البيطرية',
    image: animalLivestockImg,
    imageAlt: 'تصنيف المواشي — خدمات ومنتجات بيطرية للمواشي',
    href: PLACEHOLDER_ROUTES.animalCategory('livestock'),
  },
  {
    id: 'birds',
    slug: 'birds',
    name: 'الطيور',
    subtitle: 'التغذية المتخصصة والعناية بالطيور',
    image: animalBirdsImg,
    imageAlt: 'تصنيف الطيور — خدمات ومنتجات بيطرية للطيور',
    href: PLACEHOLDER_ROUTES.animalCategory('birds'),
  },
  {
    id: 'horses',
    slug: 'horses',
    name: 'الخيول',
    subtitle: 'مكملات ومستلزمات الرعاية للخيول',
    image: animalHorsesImg,
    imageAlt: 'تصنيف الخيول — خدمات ومنتجات بيطرية للخيول',
    href: PLACEHOLDER_ROUTES.animalCategory('horses'),
  },
];

/**
 * Section 9: Veterinary Store Categories
 */
export const STORE_CATEGORIES = [
  {
    id: 'medicines',
    slug: 'medicines',
    name: 'الأدوية البيطرية',
    description: 'علاجات ومكملات موثوقة بإشراف بيطري لمختلف الفصائل.',
    image: storeMedicinesImg,
    imageAlt: 'أدوية بيطرية وزجاجات قطارة طبية مع سماعة فحص بيطرية',
    href: PLACEHOLDER_ROUTES.storeCategory('medicines'),
  },
  {
    id: 'food',
    slug: 'food',
    name: 'الأغذية البيطرية',
    description: 'أنظمة غذائية متوازنة وطعام مخصص لمختلف المراحل العمرية.',
    image: storeFoodImg,
    imageAlt: 'أكياس تغذية وأطباق طعام صحية للحيوانات الأليفة',
    href: PLACEHOLDER_ROUTES.storeCategory('food'),
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'الإكسسوارات والعناية',
    description: 'أدوات العناية اليومية والإكسسوارات العملية المريحة للحيوان.',
    image: storeAccessoriesImg,
    imageAlt: 'رسم توضيحي لإكسسوارات الحيوانات وأدوات العناية اليومية',
    href: PLACEHOLDER_ROUTES.storeCategory('accessories'),
  },
  {
    id: 'medical-supplies',
    slug: 'medical-supplies',
    name: 'المستلزمات الطبية',
    description: 'معدات الفحص والضمادات وأدوات العيادات والمربين.',
    image: storeSuppliesImg,
    imageAlt: 'رسم توضيحي لحقيبة ومستلزمات طبية بيطرية',
    href: PLACEHOLDER_ROUTES.storeCategory('medical-supplies'),
  },
];
