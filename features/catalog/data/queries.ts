import { cacheLife, cacheTag } from 'next/cache';

import type { CatalogFilters } from '@/features/catalog/search-params';
import { CACHE_PROFILES, CACHE_TAGS } from '@/lib/cache';
import { normalizeSearchText } from '@/lib/format';
import {
  getAllProducts,
  getCollections,
  getFragranceFamilies,
  searchMockCatalog,
} from '@/lib/mock-api';
import type {
  CollectionSummary,
  FragranceFamily,
  Gender,
  PerfumeProduct,
} from '@/types/domain';

export interface KeyNoteFacet {
  slug: string;
  nameFa: string;
  monogram: string;
}

export interface CatalogFacets {
  families: Array<FragranceFamily & { count: number }>;
  collections: CollectionSummary[];
  notes: KeyNoteFacet[];
  volumes: number[];
  genderCounts: Record<Gender, number>;
  priceBounds: {
    min: number;
    max: number;
  };
}

export const KEY_NOTES_CATALOG: KeyNoteFacet[] = [
  { slug: 'cinnamon', nameFa: 'دارچین', monogram: 'C' },
  { slug: 'vanilla', nameFa: 'وانیل', monogram: 'V' },
  { slug: 'oud', nameFa: 'عود', monogram: 'O' },
  { slug: 'rose', nameFa: 'رز', monogram: 'R' },
  { slug: 'saffron', nameFa: 'زعفران', monogram: 'S' },
  { slug: 'coffee', nameFa: 'قهوه', monogram: 'Q' },
  { slug: 'bergamot', nameFa: 'برگاموت', monogram: 'B' },
  { slug: 'amberwood', nameFa: 'عنبر', monogram: 'A' },
  { slug: 'musk', nameFa: 'مشک', monogram: 'M' },
  { slug: 'leather', nameFa: 'چرم', monogram: 'L' },
  { slug: 'tobacco', nameFa: 'تنباکو', monogram: 'T' },
  { slug: 'dates', nameFa: 'خرما', monogram: 'D' },
];

const PAGE_SIZE = 9;

export async function getCatalogFacets(): Promise<CatalogFacets> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.catalogFacets(), CACHE_TAGS.perfumes());

  const [products, families, collections] = await Promise.all([
    getAllProducts(),
    getFragranceFamilies(),
    getCollections(),
  ]);

  const genderCounts: Record<Gender, number> = {
    men: 0,
    women: 0,
    unisex: 0,
  };
  const familyCounts = new Map<string, number>();
  const volumeSet = new Set<number>();

  let minPrice = Number.POSITIVE_INFINITY;
  let maxPrice = 0;

  for (const product of products) {
    genderCounts[product.gender] += 1;
    volumeSet.add(product.volumeMl);

    if (product.priceToman < minPrice) minPrice = product.priceToman;
    if (product.priceToman > maxPrice) maxPrice = product.priceToman;

    for (const familySlug of product.families) {
      familyCounts.set(familySlug, (familyCounts.get(familySlug) ?? 0) + 1);
    }
  }

  return {
    families: families.map((family) => ({
      ...family,
      count: familyCounts.get(family.slug) ?? 0,
    })),
    collections,
    notes: KEY_NOTES_CATALOG,
    volumes: Array.from(volumeSet).sort((a, b) => a - b),
    genderCounts,
    priceBounds: {
      min: Number.isFinite(minPrice) ? minPrice : 1_000_000,
      max: maxPrice > 0 ? maxPrice : 6_000_000,
    },
  };
}

function matchesLongevity(
  level: number,
  selected: CatalogFilters['longevity'],
): boolean {
  if (selected.length === 0) {
    return true;
  }

  return selected.some((bucket) => {
    if (bucket === 'medium') return level <= 3;
    if (bucket === 'long') return level === 4;
    return level >= 5;
  });
}

export function filterProducts(
  products: PerfumeProduct[],
  filters: CatalogFilters,
) {
  let pool = products;

  if (filters.q.trim().length > 0) {
    const searchHits = searchMockCatalog(filters.q);
    const allowedSlugs = new Set(searchHits.products.map((hit) => hit.slug));
    const normalized = normalizeSearchText(filters.q);

    pool = products.filter(
      (product) =>
        allowedSlugs.has(product.slug) ||
        normalizeSearchText(product.nameEn).includes(normalized) ||
        normalizeSearchText(product.nameFa).includes(normalized),
    );
  }

  const matched = pool.filter((product) => {
    if (filters.gender.length > 0 && !filters.gender.includes(product.gender)) {
      return false;
    }

    if (
      filters.season.length > 0 &&
      !filters.season.some((season) => product.seasons.includes(season))
    ) {
      return false;
    }

    if (
      filters.time !== null &&
      product.timeOfDay !== 'both' &&
      product.timeOfDay !== filters.time
    ) {
      return false;
    }

    if (
      filters.occasion.length > 0 &&
      !filters.occasion.some((occ) => product.occasions.includes(occ))
    ) {
      return false;
    }

    if (
      filters.family.length > 0 &&
      !filters.family.some((fam) => product.families.includes(fam))
    ) {
      return false;
    }

    if (
      filters.notes.length > 0 &&
      !filters.notes.every((note) => product.keyNotes.includes(note))
    ) {
      return false;
    }

    if (
      filters.collection.length > 0 &&
      !filters.collection.includes(product.collectionSlug)
    ) {
      return false;
    }

    if (
      filters.type.length > 0 &&
      !filters.type.includes(product.productType)
    ) {
      return false;
    }

    if (
      filters.volume.length > 0 &&
      !filters.volume.includes(product.volumeMl)
    ) {
      return false;
    }

    if (filters.minPrice !== null && product.priceToman < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== null && product.priceToman > filters.maxPrice) {
      return false;
    }

    if (filters.inStock && !product.inStock) {
      return false;
    }

    if (filters.onSale && product.discountPercent <= 0) {
      return false;
    }

    if (
      !matchesLongevity(product.performance.longevity.level, filters.longevity)
    ) {
      return false;
    }

    return true;
  });

  const sorted = [...matched].sort((a, b) => {
    switch (filters.sort) {
      case 'newest':
        return Number(b.isNew) - Number(a.isNew);
      case 'price_asc':
        return a.priceToman - b.priceToman;
      case 'price_desc':
        return b.priceToman - a.priceToman;
      case 'rating':
        return b.rating.average - a.rating.average;
      default:
        return (
          Number(b.isBestseller) - Number(a.isBestseller) ||
          b.rating.count - a.rating.count
        );
    }
  });

  const totalCount = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, filters.page), totalPages);
  const visibleCount = Math.min(totalCount, currentPage * PAGE_SIZE);

  return {
    items: sorted.slice(0, visibleCount),
    visibleCount,
    totalCount,
    totalPages,
    currentPage,
  };
}
