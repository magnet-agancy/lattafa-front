import type { inferParserType } from 'nuqs/server';
import {
  createSearchParamsCache,
  createSerializer,
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from 'nuqs/server';

export const GENDER_VALUES = ['men', 'women', 'unisex'] as const;
export const SEASON_VALUES = ['spring', 'summer', 'autumn', 'winter'] as const;
export const TIME_VALUES = ['day', 'night'] as const;
export const OCCASION_VALUES = [
  'daily',
  'office',
  'evening',
  'special',
] as const;
export const PRODUCT_TYPE_VALUES = [
  'edp',
  'body_spray',
  'deodorant',
  'gift_set',
] as const;
export const LONGEVITY_VALUES = ['medium', 'long', 'very_long'] as const;
export const SORT_VALUES = [
  'best',
  'newest',
  'price_asc',
  'price_desc',
  'rating',
] as const;

export const catalogParsers = {
  q: parseAsString.withDefault(''),
  gender: parseAsArrayOf(parseAsStringLiteral(GENDER_VALUES)).withDefault([]),
  season: parseAsArrayOf(parseAsStringLiteral(SEASON_VALUES)).withDefault([]),
  time: parseAsStringLiteral(TIME_VALUES),
  occasion: parseAsArrayOf(parseAsStringLiteral(OCCASION_VALUES)).withDefault(
    [],
  ),
  family: parseAsArrayOf(parseAsString).withDefault([]),
  notes: parseAsArrayOf(parseAsString).withDefault([]),
  collection: parseAsArrayOf(parseAsString).withDefault([]),
  type: parseAsArrayOf(parseAsStringLiteral(PRODUCT_TYPE_VALUES)).withDefault(
    [],
  ),
  volume: parseAsArrayOf(parseAsInteger).withDefault([]),
  minPrice: parseAsInteger,
  maxPrice: parseAsInteger,
  inStock: parseAsBoolean.withDefault(false),
  onSale: parseAsBoolean.withDefault(false),
  longevity: parseAsArrayOf(parseAsStringLiteral(LONGEVITY_VALUES)).withDefault(
    [],
  ),
  sort: parseAsStringLiteral(SORT_VALUES).withDefault('best'),
  page: parseAsInteger.withDefault(1),
};

export type CatalogFilters = inferParserType<typeof catalogParsers>;

export const catalogSearchParamsCache = createSearchParamsCache(catalogParsers);
export const serializeCatalogParams = createSerializer(catalogParsers);

export const EMPTY_CATALOG_FILTERS: CatalogFilters = {
  q: '',
  gender: [],
  season: [],
  time: null,
  occasion: [],
  family: [],
  notes: [],
  collection: [],
  type: [],
  volume: [],
  minPrice: null,
  maxPrice: null,
  inStock: false,
  onSale: false,
  longevity: [],
  sort: 'best',
  page: 1,
};

export interface CatalogSeoPolicy {
  canonical: string;
  shouldIndex: boolean;
  hasActiveFilters: boolean;
}

export function countActiveFilters(filters: CatalogFilters): number {
  let count = 0;

  if (filters.q.trim().length > 0) count += 1;
  count += filters.gender.length;
  count += filters.season.length;
  if (filters.time !== null) count += 1;
  count += filters.occasion.length;
  count += filters.family.length;
  count += filters.notes.length;
  count += filters.collection.length;
  count += filters.type.length;
  count += filters.volume.length;
  if (filters.minPrice !== null || filters.maxPrice !== null) count += 1;
  if (filters.inStock) count += 1;
  if (filters.onSale) count += 1;
  count += filters.longevity.length;

  return count;
}

export function getCatalogSeoPolicy(filters: CatalogFilters): CatalogSeoPolicy {
  const hasActiveFilters =
    countActiveFilters(filters) > 0 || filters.sort !== 'best';

  if (hasActiveFilters) {
    return {
      canonical: '/shop',
      shouldIndex: false,
      hasActiveFilters: true,
    };
  }

  const safePage = Math.max(1, filters.page);
  const canonical = safePage > 1 ? `/shop?page=${safePage}` : '/shop';

  return {
    canonical,
    shouldIndex: true,
    hasActiveFilters: false,
  };
}
