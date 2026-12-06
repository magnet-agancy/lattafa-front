import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';

import { CollectionSlider } from '@/features/home/components/collection-slider';
import { FeaturedCampaignBanner } from '@/features/home/components/featured-campaign-banner';
import { FragranceFamilyGrid } from '@/features/home/components/fragrance-family-grid';
import { GenderGrid } from '@/features/home/components/gender-grid';
import type { HeroSlide } from '@/features/home/components/hero-carousel';
import { HeroCarousel } from '@/features/home/components/hero-carousel';
import { ProductTabsSection } from '@/features/home/components/product-tabs-section';
import { ScentFinderAndAuthBanner } from '@/features/home/components/scent-finder-auth-banner';
import { SeasonGrid } from '@/features/home/components/season-grid';
import { TestimonialsSection } from '@/features/home/components/testimonials-section';
import { TrustBadgesStrip } from '@/features/home/components/trust-badges-strip';
import { CACHE_PROFILES, CACHE_TAGS } from '@/lib/cache';
import {
  getAllProducts,
  getCollections,
  getFragranceFamilies,
} from '@/lib/mock-api';

export const metadata: Metadata = {
  title: 'لطافه ایران | نمایندگی رسمی عطرهای لطافه امارات در ایران',
  description:
    'خرید اینترنتی عطرهای اصل لطافه (خمره، یارا، اسد، بدیع العود) با کد استعلام اصالت QR، فیلتر ۱۴ خانواده بویایی و ارسال سریع.',
  alternates: {
    canonical: '/',
  },
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-khamrah',
    eyebrowFa: 'کالکشن خمره',
    titleEn: 'Khamrah',
    descriptionFa: 'دارچین، خرما و وانیل؛ برای شب‌های سرد پاییز و زمستان.',
    ctaLabelFa: 'کشف خمره',
    ctaHref: '/perfumes/khamrah',
    image: '/images/hero/khamrah-hero.webp',
    placeholderLabel: 'hero · Khamrah bottle, warm studio light',
  },
  {
    id: 'slide-qahwa',
    eyebrowFa: 'نسخه جدید کالکشن خمره',
    titleEn: 'Khamrah Qahwa',
    descriptionFa:
      'قهوه عربی تازه‌دم روی پایه گرم و ادویه‌ای خمره؛ عمیق‌تر و ماندگارتر.',
    ctaLabelFa: 'مشاهده خمره قهوه',
    ctaHref: '/perfumes/khamrah-qahwa',
    image: '/images/hero/khamrah-qahwa-hero.webp',
    placeholderLabel: 'hero · Khamrah Qahwa, coffee beans & brass',
  },
  {
    id: 'slide-yara',
    eyebrowFa: 'محبوب‌ترین عطر زنانه',
    titleEn: 'Yara',
    descriptionFa: 'ارکیده نرم، میوه‌های استوایی و وانیل خامه‌ای برای هر روز.',
    ctaLabelFa: 'کشف یارا',
    ctaHref: '/perfumes/yara',
    image: '/images/hero/yara-hero.webp',
    placeholderLabel: 'hero · Yara bottle, soft daylight',
  },
  {
    id: 'slide-asad',
    eyebrowFa: 'امضای قدرتمند مردانه',
    titleEn: 'Asad',
    descriptionFa: 'فلفل سیاه، تنباکو و عنبر گرم با پخش بوی چشمگیر شبانه.',
    ctaLabelFa: 'کشف اسد',
    ctaHref: '/perfumes/asad',
    image: '/images/hero/asad-hero.webp',
    placeholderLabel: 'hero · Asad bottle, dark editorial',
  },
];

export default async function HomePage() {
  'use cache';
  cacheLife(CACHE_PROFILES.home);
  cacheTag(CACHE_TAGS.home(), CACHE_TAGS.perfumes(), CACHE_TAGS.collections());

  const [products, families, collections] = await Promise.all([
    getAllProducts(),
    getFragranceFamilies(),
    getCollections(),
  ]);

  const bestsellers = [
    ...products.filter((product) => product.isBestseller),
    ...products.filter((product) => !product.isBestseller),
  ].slice(0, 8);

  const newArrivals = [
    ...products.filter((product) => product.isNew),
    ...products.filter((product) => !product.isNew),
  ].slice(0, 8);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'لطافه ایران',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir',
    description: 'نمایندگی رسمی فروش آنلاین عطرهای لطافه امارات در ایران',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <HeroCarousel slides={HERO_SLIDES} />
      <ProductTabsSection bestsellers={bestsellers} newArrivals={newArrivals} />
      <CollectionSlider collections={collections} />
      <FragranceFamilyGrid families={families} />
      <FeaturedCampaignBanner />
      <GenderGrid />
      <SeasonGrid />
      <ScentFinderAndAuthBanner />
      <TrustBadgesStrip />
      <TestimonialsSection />
    </>
  );
}
