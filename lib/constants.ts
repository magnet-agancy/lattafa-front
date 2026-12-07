// lib/constants.ts
import type { Gender, Season } from '@/types/domain';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir';

/* -------------------------------------------------------------------------- */
/* Domain Enum Values (shared with nuqs parsers, filters & UI)                */
/* -------------------------------------------------------------------------- */

export const GENDER_VALUES = ['men', 'women', 'unisex'] as const;
export const SEASON_VALUES = ['spring', 'summer', 'autumn', 'winter'] as const;
export const TIME_VALUES = ['day', 'night'] as const;
export const OCCASION_VALUES = [
  'daily',
  'office',
  'evening',
  'special',
] as const;
export const PRODUCT_TYPE_VALUES = [
  'edp',
  'body_spray',
  'deodorant',
  'gift_set',
] as const;
export const LONGEVITY_VALUES = ['medium', 'long', 'very_long'] as const;
export const SORT_VALUES = [
  'best',
  'newest',
  'price_asc',
  'price_desc',
  'rating',
] as const;

export type TimeFilterValue = (typeof TIME_VALUES)[number];
export type OccasionValue = (typeof OCCASION_VALUES)[number];
export type ProductTypeValue = (typeof PRODUCT_TYPE_VALUES)[number];
export type LongevityBucket = (typeof LONGEVITY_VALUES)[number];
export type CatalogSortValue = (typeof SORT_VALUES)[number];

/* -------------------------------------------------------------------------- */
/* Persian Labels                                                             */
/* -------------------------------------------------------------------------- */

export const GENDER_LABELS: Record<Gender, string> = {
  men: 'مردانه',
  women: 'زنانه',
  unisex: 'یونیسکس',
};

export const SEASON_LABELS: Record<Season, string> = {
  spring: 'بهار',
  summer: 'تابستان',
  autumn: 'پاییز',
  winter: 'زمستان',
};

export const SEASON_NOTES_SUMMARY: Record<Season, string> = {
  spring: 'گل‌ها و مرکبات',
  summer: 'تازه و آبی',
  autumn: 'چوبی و ادویه‌ای',
  winter: 'عود، عنبر و وانیل',
};

export const TIME_LABELS: Record<TimeFilterValue, string> = {
  day: 'روز',
  night: 'شب',
};

export const OCCASION_LABELS: Record<OccasionValue, string> = {
  daily: 'روزمره',
  office: 'اداری',
  evening: 'مهمانی شب',
  special: 'مناسبت خاص',
};

export const PRODUCT_TYPE_LABELS: Record<ProductTypeValue, string> = {
  edp: 'ادو پرفیوم',
  body_spray: 'اسپری بدن',
  deodorant: 'دئودورانت',
  gift_set: 'ست هدیه',
};

export const LONGEVITY_LABELS: Record<LongevityBucket, string> = {
  medium: 'متوسط',
  long: 'طولانی',
  very_long: 'بسیار طولانی',
};

export const LONGEVITY_CHIP_LABELS: Record<LongevityBucket, string> = {
  medium: 'ماندگاری متوسط',
  long: 'ماندگاری طولانی',
  very_long: 'ماندگاری بسیار طولانی',
};

export const SORT_LABELS: Record<CatalogSortValue, string> = {
  best: 'پرفروش‌ترین',
  newest: 'جدیدترین',
  price_asc: 'ارزان‌ترین',
  price_desc: 'گران‌ترین',
  rating: 'بیشترین امتیاز',
};

/** Combined lookup for active filter chips in CatalogToolbar */
export const CATALOG_CHIP_LABELS: Record<string, string> = {
  ...GENDER_LABELS,
  ...SEASON_LABELS,
  ...TIME_LABELS,
  ...OCCASION_LABELS,
  ...PRODUCT_TYPE_LABELS,
  ...LONGEVITY_CHIP_LABELS,
};

/* -------------------------------------------------------------------------- */
/* Ordered Display Lists                                                      */
/* -------------------------------------------------------------------------- */

/** PDP gender badge order (men · unisex · women) */
export const PDP_GENDER_ORDER: readonly Gender[] = ['men', 'unisex', 'women'];

export const IRAN_PROVINCES = [
  'تهران',
  'اصفهان',
  'فارس',
  'خراسان رضوی',
  'آذربایجان شرقی',
  'البرز',
  'مازندران',
  'گیلان',
  'کرمانشاه',
  'ایلام',
] as const;
