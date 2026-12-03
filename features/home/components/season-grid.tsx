import Link from 'next/link';

import { SeasonIcon } from '@/components/shared/season-icon';
import type { Season } from '@/types/domain';

const SEASONS: Array<{
  slug: Season;
  nameFa: string;
  notesFa: string;
}> = [
  { slug: 'spring', nameFa: 'بهار', notesFa: 'گل‌ها و مرکبات' },
  { slug: 'summer', nameFa: 'تابستان', notesFa: 'تازه و آبی' },
  { slug: 'autumn', nameFa: 'پاییز', notesFa: 'چوبی و ادویه‌ای' },
  { slug: 'winter', nameFa: 'زمستان', notesFa: 'عود، عنبر و وانیل' },
];

export function SeasonGrid() {
  return (
    <section
      aria-labelledby="seasons-heading"
      className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-16 lg:py-16"
    >
      <div className="mb-8 flex items-baseline justify-between">
        <h2
          id="seasons-heading"
          className="text-2xl font-semibold text-ink lg:text-[32px]"
        >
          عطر هر فصل
        </h2>
      </div>

      <div className="grid grid-cols-2 border-s border-t border-line lg:grid-cols-4">
        {SEASONS.map((season) => (
          <Link
            key={season.slug}
            href={`/shop?season=${season.slug}`}
            className="group flex flex-col items-center justify-center gap-3 border-e border-b border-line bg-cream px-4 py-8 text-center transition-colors hover:bg-sand/70 lg:py-12"
          >
            <div className="flex size-12 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors group-hover:border-gold-text group-hover:text-gold-text">
              <SeasonIcon season={season.slug} className="size-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-semibold text-ink">
                {season.nameFa}
              </h3>
              <p className="text-xs text-muted-foreground">{season.notesFa}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
