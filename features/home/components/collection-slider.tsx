'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

import { AtelierImage } from '@/components/shared/atelier-image';
import { formatNumberFa } from '@/lib/format';
import type { CollectionSummary } from '@/types/domain';

interface CollectionSliderProps {
  collections: CollectionSummary[];
}

export function CollectionSlider({ collections }: CollectionSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 'next' | 'prev') {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    // In RTL, negative scrollLeft moves toward the next cards on the left
    const step = Math.max(300, track.clientWidth * 0.75);
    const delta = direction === 'next' ? -step : step;
    track.scrollBy({ left: delta, behavior: 'smooth' });
  }

  return (
    <section
      aria-labelledby="collections-heading"
      className="border-y border-line bg-sand/50 py-14 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              کالکشن‌های لطافه
            </p>
            <h2
              id="collections-heading"
              className="text-2xl font-semibold text-ink lg:text-[32px]"
            >
              مجموعه‌های منتخب لطافه
            </h2>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              aria-label="کالکشن قبلی"
              onClick={() => scrollByCard('prev')}
              className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
            >
              <ChevronRight aria-hidden={true} className="size-4" />
            </button>
            <button
              type="button"
              aria-label="کالکشن بعدی"
              onClick={() => scrollByCard('next')}
              className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
            >
              <ChevronLeft aria-hidden={true} className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
        >
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              href={`/shop?collection=${encodeURIComponent(collection.slug)}`}
              className="group block w-[78vw] shrink-0 snap-start border border-line bg-cream sm:w-[46vw] lg:w-[31%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <AtelierImage
                  src={collection.image}
                  alt={collection.nameFa}
                  placeholderLabel={`collection · ${collection.nameEn}`}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 32vw"
                  className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="space-y-2 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    dir="ltr"
                    className="font-display text-2xl font-medium text-ink group-hover:text-gold-text"
                  >
                    {collection.nameEn}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {formatNumberFa(collection.itemCount)} محصول
                  </span>
                </div>

                <p className="text-sm font-medium text-ink-2">
                  {collection.nameFa}
                </p>

                <p className="line-clamp-2 text-xs leading-6 text-muted-foreground">
                  {collection.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
