'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

import { AtelierImage } from '@/components/shared/atelier-image';
import type { FragranceFamily } from '@/types/domain';

interface FragranceFamilyGridProps {
  families: FragranceFamily[];
}

export function FragranceFamilyGrid({ families }: FragranceFamilyGridProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollTrack(direction: 'next' | 'prev') {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const step = Math.max(260, track.clientWidth * 0.75);
    const delta = direction === 'next' ? -step : step;
    track.scrollBy({ left: delta, behavior: 'smooth' });
  }

  return (
    <section
      aria-labelledby="families-heading"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            خرید بر اساس رایحه
          </p>
          <h2
            id="families-heading"
            className="text-2xl font-semibold text-ink lg:text-[32px]"
          >
            خانواده‌های بویایی
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="text-xs font-medium text-gold-text underline underline-offset-4 transition-colors hover:text-ink sm:text-sm"
          >
            فیلتر پیشرفته رایحه‌ها
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              aria-label="رایحه قبلی"
              onClick={() => scrollTrack('prev')}
              className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
            >
              <ChevronRight aria-hidden={true} className="size-4" />
            </button>
            <button
              type="button"
              aria-label="رایحه بعدی"
              onClick={() => scrollTrack('next')}
              className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
            >
              <ChevronLeft aria-hidden={true} className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto pb-2 sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {families.map((family) => (
          <li
            key={family.slug}
            className="w-[42vw] shrink-0 snap-start sm:w-[28vw] md:w-[22vw] lg:w-[176px]"
          >
            <Link
              href={`/shop?family=${encodeURIComponent(family.slug)}`}
              className="group block border border-line bg-cream transition-colors hover:border-ink"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <AtelierImage
                  src={family.image}
                  alt={`عطرهای با رایحه ${family.nameFa}`}
                  placeholderLabel={family.nameEn}
                  sizes="(max-width: 640px) 44vw, (max-width: 1024px) 24vw, 180px"
                  className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col items-center px-2 py-2.5 text-center">
                <span className="text-xs font-semibold text-ink group-hover:text-gold-text">
                  {family.nameFa}
                </span>
                <span
                  dir="ltr"
                  className="font-display text-[11px] text-muted-foreground italic"
                >
                  {family.nameEn}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
