import Link from 'next/link';

import { AtelierImage } from '@/components/shared/atelier-image';

const GENDER_CARDS = [
  {
    slug: 'men',
    nameFa: 'مردانه',
    nameEn: 'Men',
    image: '/images/gender/men.webp',
    placeholderLabel: 'men · lifestyle',
  },
  {
    slug: 'women',
    nameFa: 'زنانه',
    nameEn: 'Women',
    image: '/images/gender/women.webp',
    placeholderLabel: 'women · lifestyle',
  },
  {
    slug: 'unisex',
    nameFa: 'یونیسکس',
    nameEn: 'Unisex',
    image: '/images/gender/unisex.webp',
    placeholderLabel: 'unisex · still life',
  },
] as const;

export function GenderGrid() {
  return (
    <section
      aria-labelledby="gender-heading"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-24"
    >
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h2
          id="gender-heading"
          className="text-2xl font-semibold text-ink lg:text-[32px]"
        >
          برای چه کسی؟
        </h2>

        <Link
          href="/shop"
          className="text-xs font-medium text-gold-text underline underline-offset-4 transition-colors hover:text-ink sm:text-sm"
        >
          همه عطرها
        </Link>
      </div>

      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
        {GENDER_CARDS.map((card) => (
          <Link
            key={card.slug}
            href={`/shop?gender=${card.slug}`}
            className="group block w-[72vw] shrink-0 snap-start sm:w-[45vw] lg:w-auto"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <AtelierImage
                src={card.image}
                alt={`عطرهای ${card.nameFa} لطافه`}
                placeholderLabel={card.placeholderLabel}
                sizes="(max-width: 1024px) 75vw, 33vw"
                className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
              />
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-base font-semibold text-ink group-hover:text-gold-text">
                {card.nameFa}
              </span>
              <span
                dir="ltr"
                className="font-display text-sm text-muted-foreground italic"
              >
                {card.nameEn}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
