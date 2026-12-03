'use client';

import { SlidersHorizontal } from 'lucide-react';
import { useQueryStates } from 'nuqs';
import { useState, useTransition } from 'react';

import { SeasonIcon } from '@/components/shared/season-icon';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import type { CatalogFacets } from '@/features/catalog/data/queries';
import {
  catalogParsers,
  countActiveFilters,
  EMPTY_CATALOG_FILTERS,
  GENDER_VALUES,
  LONGEVITY_VALUES,
  OCCASION_VALUES,
  PRODUCT_TYPE_VALUES,
  SEASON_VALUES,
  TIME_VALUES,
} from '@/features/catalog/search-params';
import { formatNumberFa, formatToman } from '@/lib/format';
import { cn } from '@/lib/utils';

const GENDER_LABELS: Record<(typeof GENDER_VALUES)[number], string> = {
  men: 'مردانه',
  women: 'زنانه',
  unisex: 'یونیسکس',
};

const SEASON_LABELS: Record<(typeof SEASON_VALUES)[number], string> = {
  spring: 'بهار',
  summer: 'تابستان',
  autumn: 'پاییز',
  winter: 'زمستان',
};

const TIME_LABELS: Record<(typeof TIME_VALUES)[number], string> = {
  day: 'روز',
  night: 'شب',
};

const OCCASION_LABELS: Record<(typeof OCCASION_VALUES)[number], string> = {
  daily: 'روزمره',
  office: 'اداری',
  evening: 'مهمانی شب',
  special: 'مناسبت خاص',
};

const TYPE_LABELS: Record<(typeof PRODUCT_TYPE_VALUES)[number], string> = {
  edp: 'ادو پرفیوم',
  body_spray: 'اسپری بدن',
  deodorant: 'دئودورانت',
  gift_set: 'ست هدیه',
};

const LONGEVITY_LABELS: Record<(typeof LONGEVITY_VALUES)[number], string> = {
  medium: 'متوسط',
  long: 'طولانی',
  very_long: 'بسیار طولانی',
};

interface FilterFieldsProps {
  facets: CatalogFacets;
}

function FilterFields({ facets }: FilterFieldsProps) {
  const [isPending, startTransition] = useTransition();
  const [filters, setFilters] = useQueryStates(catalogParsers, {
    shallow: false,
    startTransition,
    clearOnDefault: true,
    scroll: false,
  });

  // Holds live drag position only while dragging; null derives directly from URL
  const [draftPrice, setDraftPrice] = useState<[number, number] | null>(null);

  const activePrice: [number, number] = draftPrice ?? [
    filters.minPrice ?? facets.priceBounds.min,
    filters.maxPrice ?? facets.priceBounds.max,
  ];

  function commitPriceRange(nextRange: [number, number]) {
    setDraftPrice(null);
    void setFilters({
      minPrice: nextRange[0] <= facets.priceBounds.min ? null : nextRange[0],
      maxPrice: nextRange[1] >= facets.priceBounds.max ? null : nextRange[1],
      page: 1,
    });
  }

  function toggleArrayValue<T extends string | number>(
    list: T[],
    value: T,
  ): T[] {
    return list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value];
  }

  return (
    <div
      data-pending={isPending ? 'true' : 'false'}
      className="min-w-0 space-y-7 text-sm data-[pending=true]:opacity-70"
    >
      {/* Gender */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">جنسیت</legend>
        <div className="space-y-2.5">
          {GENDER_VALUES.map((gender) => {
            const isChecked = filters.gender.includes(gender);

            return (
              <label
                key={gender}
                className="flex cursor-pointer items-center justify-between text-xs text-ink-2"
              >
                <span className="flex items-center gap-2.5">
                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={() =>
                      void setFilters({
                        gender: toggleArrayValue(filters.gender, gender),
                        page: 1,
                      })
                    }
                  />
                  <span>{GENDER_LABELS[gender]}</span>
                </span>
                <span className="text-muted-foreground">
                  {formatNumberFa(facets.genderCounts[gender])}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Season */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">فصل</legend>
        <div className="grid grid-cols-4 gap-1.5">
          {SEASON_VALUES.map((season) => {
            const isSelected = filters.season.includes(season);

            return (
              <button
                key={season}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    season: toggleArrayValue(filters.season, season),
                    page: 1,
                  })
                }
                className={cn(
                  'flex min-w-0 flex-col items-center gap-1.5 border px-1 py-2.5 text-[11px] transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink hover:border-ink',
                )}
              >
                <SeasonIcon season={season} className="size-4" />
                <span className="truncate">{SEASON_LABELS[season]}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Time of Day */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">روز یا شب</legend>
        <div className="grid grid-cols-2 gap-2">
          {TIME_VALUES.map((time) => {
            const isSelected = filters.time === time;

            return (
              <button
                key={time}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    time: isSelected ? null : time,
                    page: 1,
                  })
                }
                className={cn(
                  'border py-2 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink hover:border-ink',
                )}
              >
                {TIME_LABELS[time]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Occasion */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">مناسبت</legend>
        <div className="flex flex-wrap gap-1.5">
          {OCCASION_VALUES.map((occ) => {
            const isSelected = filters.occasion.includes(occ);

            return (
              <button
                key={occ}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    occasion: toggleArrayValue(filters.occasion, occ),
                    page: 1,
                  })
                }
                className={cn(
                  'rounded-full border px-3 py-1 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2 hover:border-ink',
                )}
              >
                {OCCASION_LABELS[occ]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 14 Fragrance Families */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">
          خانواده بویایی (۱۴ گروه)
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {facets.families.map((family) => {
            const isSelected = filters.family.includes(family.slug);

            return (
              <button
                key={family.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    family: toggleArrayValue(filters.family, family.slug),
                    page: 1,
                  })
                }
                className={cn(
                  'rounded-full border px-3 py-1 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2 hover:border-ink',
                )}
              >
                {family.nameFa}{' '}
                <span className="opacity-65">
                  ({formatNumberFa(family.count)})
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Key Notes */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">نت‌های کلیدی</legend>
        <div className="grid grid-cols-4 gap-2">
          {facets.notes.map((note) => {
            const isSelected = filters.notes.includes(note.slug);

            return (
              <button
                key={note.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    notes: toggleArrayValue(filters.notes, note.slug),
                    page: 1,
                  })
                }
                className="group flex min-w-0 flex-col items-center gap-1 text-center"
              >
                <span
                  dir="ltr"
                  className={cn(
                    'flex size-10 items-center justify-center rounded-full border font-display text-sm italic transition-colors',
                    isSelected
                      ? 'border-ink bg-ink text-gold'
                      : 'border-line bg-cream text-gold-text group-hover:border-ink',
                  )}
                >
                  {note.monogram}
                </span>
                <span className="w-full truncate text-[11px] text-ink-2">
                  {note.nameFa}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Collections */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">کالکشن</legend>
        <div className="space-y-2">
          {facets.collections.map((collection) => {
            const isChecked = filters.collection.includes(collection.slug);

            return (
              <label
                key={collection.slug}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-ink-2"
              >
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() =>
                    void setFilters({
                      collection: toggleArrayValue(
                        filters.collection,
                        collection.slug,
                      ),
                      page: 1,
                    })
                  }
                />
                <span>{collection.nameFa}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Product Type */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">نوع محصول</legend>
        <div className="flex flex-wrap gap-1.5">
          {PRODUCT_TYPE_VALUES.map((type) => {
            const isSelected = filters.type.includes(type);

            return (
              <button
                key={type}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    type: toggleArrayValue(filters.type, type),
                    page: 1,
                  })
                }
                className={cn(
                  'rounded-full border px-3 py-1 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2 hover:border-ink',
                )}
              >
                {TYPE_LABELS[type]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Volume */}
      <fieldset className="min-w-0 space-y-3 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">حجم</legend>
        <div className="flex flex-wrap gap-2">
          {facets.volumes.map((volume) => {
            const isSelected = filters.volume.includes(volume);

            return (
              <button
                key={volume}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    volume: toggleArrayValue(filters.volume, volume),
                    page: 1,
                  })
                }
                className={cn(
                  'border px-3 py-1.5 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink hover:border-ink',
                )}
              >
                {formatNumberFa(volume)} میل
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="min-w-0 space-y-4 border-b border-line pb-6">
        <legend className="text-xs font-semibold text-ink">قیمت (تومان)</legend>
        <div className="px-2">
          <Slider
            min={facets.priceBounds.min}
            max={facets.priceBounds.max}
            step={50_000}
            value={activePrice}
            onValueChange={(value) => {
              if (Array.isArray(value) && value.length === 2) {
                setDraftPrice([Number(value[0]), Number(value[1])]);
              }
            }}
            onValueCommitted={(value) => {
              if (Array.isArray(value) && value.length === 2) {
                commitPriceRange([Number(value[0]), Number(value[1])]);
              }
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] text-ink-2">
          <div className="border border-line bg-white px-2 py-2 text-center">
            از {formatToman(activePrice[0])}
          </div>
          <div className="border border-line bg-white px-2 py-2 text-center">
            تا {formatToman(activePrice[1])}
          </div>
        </div>
      </fieldset>

      {/* Switches */}
      <div className="space-y-3.5 border-b border-line pb-6">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-ink">
          <span>فقط کالاهای موجود</span>
          <Switch
            checked={filters.inStock}
            onCheckedChange={(checked) =>
              void setFilters({ inStock: checked, page: 1 })
            }
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-ink">
          <span>فقط تخفیف‌دار</span>
          <Switch
            checked={filters.onSale}
            onCheckedChange={(checked) =>
              void setFilters({ onSale: checked, page: 1 })
            }
          />
        </label>
      </div>

      {/* Longevity */}
      <fieldset className="min-w-0 space-y-3">
        <legend className="text-xs font-semibold text-ink">ماندگاری</legend>
        <div className="grid grid-cols-3 gap-1.5">
          {LONGEVITY_VALUES.map((bucket) => {
            const isSelected = filters.longevity.includes(bucket);

            return (
              <button
                key={bucket}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  void setFilters({
                    longevity: toggleArrayValue(filters.longevity, bucket),
                    page: 1,
                  })
                }
                className={cn(
                  'border px-1 py-2 text-[11px] transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink hover:border-ink',
                )}
              >
                {LONGEVITY_LABELS[bucket]}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export function CatalogDesktopSidebar({ facets }: FilterFieldsProps) {
  const [filters, setFilters] = useQueryStates(catalogParsers, {
    shallow: false,
    clearOnDefault: true,
    scroll: false,
  });

  const activeCount = countActiveFilters(filters);

  return (
    <aside aria-label="فیلترهای فروشگاه" className="hidden min-w-0 lg:block">
      <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-x-hidden overflow-y-auto pe-2">
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
          <h2 className="text-sm font-semibold text-ink">فیلترها</h2>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={() => void setFilters(EMPTY_CATALOG_FILTERS)}
              className="text-xs text-gold-text underline underline-offset-4 hover:text-ink"
            >
              پاک کردن همه
            </button>
          ) : null}
        </div>

        <FilterFields facets={facets} />
      </div>
    </aside>
  );
}

interface MobileFilterSheetProps {
  facets: CatalogFacets;
  totalCount: number;
}

export function MobileFilterSheet({
  facets,
  totalCount,
}: MobileFilterSheetProps) {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useQueryStates(catalogParsers, {
    shallow: false,
    clearOnDefault: true,
    scroll: false,
  });

  const activeCount = countActiveFilters(filters);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-2 border border-line bg-cream px-4 py-2.5 text-xs font-medium text-ink lg:hidden"
          />
        }
      >
        <SlidersHorizontal aria-hidden={true} className="size-3.5" />
        <span>فیلترها</span>
        {activeCount > 0 ? (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-ink text-[10px] text-cream">
            {formatNumberFa(activeCount)}
          </span>
        ) : null}
      </SheetTrigger>

      <SheetContent
        side="bottom"
        className="flex h-[86dvh] max-h-[86dvh] flex-col overflow-hidden border-t border-line bg-cream p-0"
      >
        <SheetHeader className="shrink-0 border-b border-line px-5 py-4 text-start">
          <SheetTitle className="text-base font-semibold text-ink">
            فیلترها
          </SheetTitle>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 py-5">
          <FilterFields facets={facets} />
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-line bg-cream p-4">
          <button
            type="button"
            onClick={() => void setFilters(EMPTY_CATALOG_FILTERS)}
            className="border border-ink bg-cream py-3 text-xs font-medium text-ink"
          >
            پاک کردن
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="col-span-2 bg-ink py-3 text-xs font-medium text-cream"
          >
            نمایش {formatNumberFa(totalCount)} عطر
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
