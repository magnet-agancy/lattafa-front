import { Moon, Sun } from 'lucide-react';

import { AtelierImage } from '@/components/shared/atelier-image';
import { SeasonIcon } from '@/components/shared/season-icon';
import { formatNumberFa } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Gender, PerfumeProduct, Season } from '@/types/domain';

interface OlfactoryProfileProps {
  product: PerfumeProduct;
}

const ALL_SEASONS: Array<{ slug: Season; labelFa: string }> = [
  { slug: 'spring', labelFa: 'بهار' },
  { slug: 'summer', labelFa: 'تابستان' },
  { slug: 'autumn', labelFa: 'پاییز' },
  { slug: 'winter', labelFa: 'زمستان' },
];

const ALL_GENDERS: Array<{ slug: Gender; labelFa: string }> = [
  { slug: 'men', labelFa: 'مردانه' },
  { slug: 'unisex', labelFa: 'یونیسکس' },
  { slug: 'women', labelFa: 'زنانه' },
];

function PerformanceMeter({
  labelFa,
  level,
  descriptionFa,
}: {
  labelFa: string;
  level: number;
  descriptionFa: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-semibold text-ink">{labelFa}</span>
        <span className="text-muted-foreground">{descriptionFa}</span>
      </div>

      <div
        role="meter"
        aria-label={labelFa}
        aria-valuenow={level}
        aria-valuemin={1}
        aria-valuemax={5}
        className="grid grid-cols-5 gap-1.5"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={cn(
              'h-1.5 transition-colors',
              index < level ? 'bg-ink' : 'bg-line/70',
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function OlfactoryProfile({ product }: OlfactoryProfileProps) {
  const stages = [
    {
      key: 'top',
      titleFa: 'نت آغازین',
      windowFa: product.olfactoryTimeline.top.windowFa,
      notes: product.olfactoryTimeline.top.notes,
    },
    {
      key: 'heart',
      titleFa: 'نت میانی',
      windowFa: product.olfactoryTimeline.heart.windowFa,
      notes: product.olfactoryTimeline.heart.notes,
    },
    {
      key: 'base',
      titleFa: 'نت پایه',
      windowFa: product.olfactoryTimeline.base.windowFa,
      notes: product.olfactoryTimeline.base.notes,
    },
  ] as const;

  const isDay = product.timeOfDay === 'day' || product.timeOfDay === 'both';
  const isNight = product.timeOfDay === 'night' || product.timeOfDay === 'both';

  return (
    <section
      aria-labelledby="olfactory-heading"
      className="border-y border-line bg-sand/45 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] space-y-14 px-4 sm:px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              پروفایل رایحه
            </p>
            <h2
              id="olfactory-heading"
              className="text-2xl font-semibold text-ink lg:text-[32px]"
            >
              سیر رایحه روی پوست
            </h2>
          </div>

          <p className="text-xs text-muted-foreground">
            از اولین اسپری تا ساعت‌ها بعد
          </p>
        </div>

        {/* Hybrid 3-Column Timed Note Progression with Images */}
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {stages.map((stage, stageIndex) => (
            <div
              key={stage.key}
              className={cn(
                'space-y-5',
                stageIndex > 0
                  ? 'border-t border-line pt-6 md:border-s md:border-t-0 md:ps-8 md:pt-0'
                  : '',
              )}
            >
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-ink">
                  {stage.titleFa}
                </h3>
                <p className="text-xs font-medium text-gold-text">
                  {stage.windowFa}
                </p>
              </div>

              <ul className="space-y-3">
                {stage.notes.map((note) => (
                  <li key={note.slug} className="flex items-center gap-3.5">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-line bg-cream">
                      <AtelierImage
                        src={note.icon}
                        alt={note.nameFa}
                        placeholderLabel={note.slug.slice(0, 1).toUpperCase()}
                        sizes="48px"
                      />
                    </div>
                    <span className="text-sm font-medium text-ink">
                      {note.nameFa}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accords + Performance + Wearability Grid */}
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
          {/* Accords & Performance (Left/Start 7 cols) */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
                آکوردهای اصلی
              </h3>

              <ul className="space-y-2">
                {product.accords.map((accord) => (
                  <li key={accord.nameFa}>
                    <div
                      style={{
                        width: `${Math.max(28, accord.strength)}%`,
                        backgroundColor: accord.color,
                      }}
                      className="flex items-center px-3.5 py-2 text-xs font-medium text-cream"
                    >
                      {accord.nameFa}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 border-t border-line pt-6">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
                  عملکرد رایحه
                </h3>
                <span className="text-[11px] text-muted-foreground">
                  بر اساس نظر {formatNumberFa(product.rating.count)} خریدار
                </span>
              </div>

              <PerformanceMeter
                labelFa="ماندگاری"
                level={product.performance.longevity.level}
                descriptionFa={product.performance.longevity.labelFa}
              />
              <PerformanceMeter
                labelFa="پخش بو"
                level={product.performance.sillage.level}
                descriptionFa={product.performance.sillage.labelFa}
              />
              <PerformanceMeter
                labelFa="شدت"
                level={product.performance.intensity.level}
                descriptionFa={product.performance.intensity.labelFa}
              />
            </div>
          </div>

          {/* Wearability Matrix (Right/End 5 cols) */}
          <div className="space-y-8 border-t border-line pt-8 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
            {/* Suitable Seasons */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
                فصل مناسب
              </h3>

              <div className="grid grid-cols-4 gap-3">
                {ALL_SEASONS.map((season) => {
                  const isActive = product.seasons.includes(season.slug);

                  return (
                    <div
                      key={season.slug}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div
                        className={cn(
                          'flex size-12 items-center justify-center rounded-full border transition-colors',
                          isActive
                            ? 'border-ink bg-ink text-gold'
                            : 'border-line bg-cream text-muted-foreground/60',
                        )}
                      >
                        <SeasonIcon season={season.slug} className="size-5" />
                      </div>
                      <span
                        className={cn(
                          'text-xs',
                          isActive
                            ? 'font-semibold text-ink'
                            : 'text-muted-foreground',
                        )}
                      >
                        {season.labelFa}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time of Day */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
                زمان استفاده
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className={cn(
                    'flex items-center justify-center gap-2 border py-3 text-xs font-medium',
                    isDay
                      ? 'border-ink bg-ink text-cream'
                      : 'border-line bg-cream text-muted-foreground',
                  )}
                >
                  <Sun aria-hidden={true} className="size-4" />
                  <span>روز</span>
                </div>

                <div
                  className={cn(
                    'flex items-center justify-center gap-2 border py-3 text-xs font-medium',
                    isNight
                      ? 'border-ink bg-ink text-cream'
                      : 'border-line bg-cream text-muted-foreground',
                  )}
                >
                  <Moon aria-hidden={true} className="size-4" />
                  <span>شب</span>
                </div>
              </div>
            </div>

            {/* 3 Discrete Gender Badges (Client Revision: replaces gradient spectrum) */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
                جنسیت
              </h3>

              <div className="grid grid-cols-3 gap-2">
                {ALL_GENDERS.map((gender) => {
                  const isActive = product.gender === gender.slug;

                  return (
                    <div
                      key={gender.slug}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'border py-2.5 text-center text-xs transition-colors',
                        isActive
                          ? 'border-ink bg-ink font-semibold text-cream'
                          : 'border-line bg-cream text-muted-foreground',
                      )}
                    >
                      {gender.labelFa}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
