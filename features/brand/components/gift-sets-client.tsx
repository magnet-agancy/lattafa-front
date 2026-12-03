// features/brand/components/gift-sets-client.tsx
'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { formatToman } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';

interface GiftSetItem {
  id: string;
  slug: string;
  titleFa: string;
  contentsFa: string;
  priceToman: number;
  badgeFa?: string;
  category: 'men' | 'women' | 'couple';
  image: string;
}

const GIFT_SETS: GiftSetItem[] = [
  {
    id: 'gift_khamrah',
    slug: 'khamrah',
    titleFa: 'ست هدیه خمره',
    contentsFa: 'عطر ۱۰۰ میل + اسپری بدن ۲۵۰ میل',
    priceToman: 4650000,
    badgeFa: 'پرفروش',
    category: 'couple',
    image: '/images/gifts/khamrah-set.webp',
  },
  {
    id: 'gift_yara',
    slug: 'yara',
    titleFa: 'ست هدیه یارا',
    contentsFa: 'عطر ۱۰۰ میل + لوسیون بدن',
    priceToman: 3590000,
    category: 'women',
    image: '/images/gifts/yara-set.webp',
  },
  {
    id: 'gift_asad',
    slug: 'asad',
    titleFa: 'ست هدیه اسد',
    contentsFa: 'عطر ۱۰۰ میل + دئودورانت',
    priceToman: 3790000,
    category: 'men',
    image: '/images/gifts/asad-set.webp',
  },
  {
    id: 'gift_couple',
    slug: 'khamrah',
    titleFa: 'ست زوج',
    contentsFa: 'خمره + یارا در جعبه مشترک',
    priceToman: 6490000,
    badgeFa: 'ویژه یلدا',
    category: 'couple',
    image: '/images/gifts/couple-set.webp',
  },
  {
    id: 'gift_badee',
    slug: 'badee-al-oud-amethyst',
    titleFa: 'ست بدیع العود',
    contentsFa: 'آمیتیست + آنر اند گلوری',
    priceToman: 6790000,
    badgeFa: 'جدید',
    category: 'couple',
    image: '/images/gifts/badee-set.webp',
  },
  {
    id: 'gift_discovery',
    slug: 'oud-mood',
    titleFa: 'ست اکتشاف عود',
    contentsFa: 'سه عطر عودی ۳۰ میل',
    priceToman: 3290000,
    category: 'men',
    image: '/images/gifts/discovery-set.webp',
  },
];

type GiftFilter = 'all' | 'men' | 'women' | 'couple' | 'under_4m';

const FILTER_CHIPS: Array<{ id: GiftFilter; labelFa: string }> = [
  { id: 'all', labelFa: 'همه' },
  { id: 'men', labelFa: 'برای آقایان' },
  { id: 'women', labelFa: 'برای بانوان' },
  { id: 'couple', labelFa: 'زوج' },
  { id: 'under_4m', labelFa: 'زیر ۴ میلیون' },
];

export function GiftSetsClient() {
  const [filter, setFilter] = useState<GiftFilter>('all');
  const addItem = useCartStore((state) => state.addItem);

  const visibleSets = GIFT_SETS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'under_4m') return item.priceToman < 4_000_000;
    return item.category === filter;
  });

  return (
    <div className="space-y-12">
      {/* Dark Seasonal Hero */}
      <section className="grid bg-noir text-noir-text lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-4 p-8 lg:col-span-6 lg:p-14">
          <p className="text-xs font-medium tracking-[0.1em] text-gold">
            ست‌های هدیه لطافه
          </p>
          <h1 className="text-3xl leading-[1.35] font-semibold text-noir-text lg:text-[42px]">
            هدیه‌ای که بوی خاطره می‌دهد
          </h1>
          <p className="max-w-md text-sm leading-8 text-noir-text/75">
            همه ست‌ها در جعبه هدیه رسمی لطافه به همراه کارت یادداشت دست‌نویس
            ارسال می‌شوند.
          </p>
        </div>

        <div className="relative aspect-[16/10] bg-ink-2 lg:col-span-6 lg:aspect-auto">
          <AtelierImage
            src="/images/gifts/hero-gift-boxes.webp"
            alt="ست‌های هدیه لطافه"
            placeholderLabel="gift boxes still life"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={true}
          />
        </div>
      </section>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {FILTER_CHIPS.map((chip) => {
          const active = filter === chip.id;

          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.id)}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
                active
                  ? 'border-ink bg-ink text-cream'
                  : 'border-line bg-cream text-ink-2 hover:border-ink',
              )}
            >
              {chip.labelFa}
            </button>
          );
        })}
      </div>

      {/* Gift Set Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSets.map((setItem) => (
          <article
            key={setItem.id}
            className="flex flex-col justify-between border border-line bg-white"
          >
            <div>
              <div className="relative aspect-square bg-sand">
                <AtelierImage
                  src={setItem.image}
                  alt={setItem.titleFa}
                  placeholderLabel="gift box"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                {setItem.badgeFa ? (
                  <span className="absolute start-3 top-3 bg-ink px-2.5 py-1 text-[11px] font-medium text-cream">
                    {setItem.badgeFa}
                  </span>
                ) : null}
              </div>

              <div className="space-y-1.5 p-5">
                <h2 className="text-base font-semibold text-ink">
                  {setItem.titleFa}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {setItem.contentsFa}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
              <span className="text-sm font-semibold text-ink">
                {formatToman(setItem.priceToman)}
              </span>

              <button
                type="button"
                onClick={() => {
                  addItem({
                    productId: setItem.id,
                    variantId: `${setItem.id}_v1`,
                    slug: setItem.slug,
                    nameEn: setItem.titleFa,
                    nameFa: setItem.titleFa,
                    variantLabelFa: setItem.contentsFa,
                    priceToman: setItem.priceToman,
                    image: setItem.image,
                  });
                  toast(`${setItem.titleFa} به سبد اضافه شد`);
                }}
                className="cursor-pointer bg-ink px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
              >
                افزودن به سبد
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
