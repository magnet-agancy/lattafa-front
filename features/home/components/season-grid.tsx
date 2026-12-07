import Link from 'next/link';

import { SeasonIcon } from '@/components/shared/season-icon';
import {
  SEASON_LABELS,
  SEASON_NOTES_SUMMARY,
  SEASON_VALUES,
} from '@/lib/constants';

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
        {SEASON_VALUES.map((season) => (
          <Link key={season} href={`/shop?season=${season}`} className="...">
            <div className="...">
              <SeasonIcon season={season} className="size-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-ink">
                {SEASON_LABELS[season]}
              </h3>
              <p className="text-xs text-muted-foreground">
                {SEASON_NOTES_SUMMARY[season]}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
