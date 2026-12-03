'use client';

import { X } from 'lucide-react';
import { useQueryStates } from 'nuqs';
import { useTransition } from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MobileFilterSheet } from '@/features/catalog/components/catalog-filters';
import type { CatalogFacets } from '@/features/catalog/data/queries';
import {
  catalogParsers,
  EMPTY_CATALOG_FILTERS,
  SORT_VALUES,
} from '@/features/catalog/search-params';
import { formatNumberFa } from '@/lib/format';

const SORT_LABELS: Record<(typeof SORT_VALUES)[number], string> = {
  best: 'پرفروش‌ترین',
  newest: 'جدیدترین',
  price_asc: 'ارزان‌ترین',
  price_desc: 'گران‌ترین',
  rating: 'بیشترین امتیاز',
};

const QUICK_LABELS: Record<string, string> = {
  men: 'مردانه',
  women: 'زنانه',
  unisex: 'یونیسکس',
  spring: 'بهار',
  summer: 'تابستان',
  autumn: 'پاییز',
  winter: 'زمستان',
  day: 'روز',
  night: 'شب',
  daily: 'روزمره',
  office: 'اداری',
  evening: 'مهمانی شب',
  special: 'مناسبت خاص',
  edp: 'ادو پرفیوم',
  body_spray: 'اسپری بدن',
  deodorant: 'دئودورانت',
  gift_set: 'ست هدیه',
  medium: 'ماندگاری متوسط',
  long: 'ماندگاری طولانی',
  very_long: 'ماندگاری بسیار طولانی',
};

interface CatalogToolbarProps {
  facets: CatalogFacets;
  totalCount: number;
}

interface FilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

export function CatalogToolbar({ facets, totalCount }: CatalogToolbarProps) {
  const [, startTransition] = useTransition();
  const [filters, setFilters] = useQueryStates(catalogParsers, {
    shallow: false,
    startTransition,
    clearOnDefault: true,
    scroll: false,
  });

  const familyNameMap = new Map(
    facets.families.map((family) => [family.slug, family.nameFa]),
  );
  const noteNameMap = new Map(
    facets.notes.map((note) => [note.slug, note.nameFa]),
  );
  const collectionNameMap = new Map(
    facets.collections.map((col) => [col.slug, col.nameFa]),
  );

  const chips: FilterChip[] = [];

  if (filters.q.trim()) {
    chips.push({
      id: 'q',
      label: `جستجو: ${filters.q}`,
      onRemove: () => void setFilters({ q: '', page: 1 }),
    });
  }

  for (const g of filters.gender) {
    chips.push({
      id: `gender-${g}`,
      label: QUICK_LABELS[g] ?? g,
      onRemove: () =>
        void setFilters({
          gender: filters.gender.filter((item) => item !== g),
          page: 1,
        }),
    });
  }

  for (const s of filters.season) {
    chips.push({
      id: `season-${s}`,
      label: QUICK_LABELS[s] ?? s,
      onRemove: () =>
        void setFilters({
          season: filters.season.filter((item) => item !== s),
          page: 1,
        }),
    });
  }

  if (filters.time) {
    chips.push({
      id: `time-${filters.time}`,
      label: QUICK_LABELS[filters.time] ?? filters.time,
      onRemove: () => void setFilters({ time: null, page: 1 }),
    });
  }

  for (const fam of filters.family) {
    chips.push({
      id: `family-${fam}`,
      label: familyNameMap.get(fam) ?? fam,
      onRemove: () =>
        void setFilters({
          family: filters.family.filter((item) => item !== fam),
          page: 1,
        }),
    });
  }

  for (const note of filters.notes) {
    chips.push({
      id: `note-${note}`,
      label: noteNameMap.get(note) ?? note,
      onRemove: () =>
        void setFilters({
          notes: filters.notes.filter((item) => item !== note),
          page: 1,
        }),
    });
  }

  for (const col of filters.collection) {
    chips.push({
      id: `col-${col}`,
      label: collectionNameMap.get(col) ?? col,
      onRemove: () =>
        void setFilters({
          collection: filters.collection.filter((item) => item !== col),
          page: 1,
        }),
    });
  }

  if (filters.inStock) {
    chips.push({
      id: 'in-stock',
      label: 'فقط موجود',
      onRemove: () => void setFilters({ inStock: false, page: 1 }),
    });
  }

  if (filters.onSale) {
    chips.push({
      id: 'on-sale',
      label: 'فقط تخفیف‌دار',
      onRemove: () => void setFilters({ onSale: false, page: 1 }),
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        {/* Mobile Controls Row */}
        <div className="flex w-full items-center gap-2 lg:w-auto">
          <MobileFilterSheet facets={facets} totalCount={totalCount} />

          <div className="flex flex-1 items-center gap-2 lg:flex-initial">
            <span className="hidden text-xs text-muted-foreground lg:inline">
              مرتب‌سازی:
            </span>
            <Select
              value={filters.sort}
              onValueChange={(value) => {
                if (
                  value &&
                  SORT_VALUES.includes(value as (typeof SORT_VALUES)[number])
                ) {
                  void setFilters({
                    sort: value as (typeof SORT_VALUES)[number],
                    page: 1,
                  });
                }
              }}
            >
              <SelectTrigger className="h-10 w-full min-w-[160px] border-line bg-cream text-xs lg:w-[180px] ps-2">
                <SelectValue>{SORT_LABELS[filters.sort]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {SORT_VALUES.map((option) => (
                  <SelectItem key={option} value={option} className="text-xs">
                    {SORT_LABELS[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <p className="text-xs font-medium text-muted-foreground">
          {formatNumberFa(totalCount)} عطر
        </p>
      </div>

      {/* Active Filter Chips */}
      {chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs text-cream transition-opacity hover:opacity-85"
            >
              <span>{chip.label}</span>
              <X aria-hidden={true} className="size-3" />
            </button>
          ))}

          <button
            type="button"
            onClick={() => void setFilters(EMPTY_CATALOG_FILTERS)}
            className="text-xs text-gold-text underline underline-offset-4 hover:text-ink"
          >
            پاک کردن همه
          </button>
        </div>
      ) : null}
    </div>
  );
}
