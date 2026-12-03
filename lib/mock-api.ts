import { cacheLife, cacheTag } from 'next/cache';
import { connection } from 'next/server';

import rawDb from '@/data/mock-db.json';
import { CACHE_PROFILES, CACHE_TAGS } from '@/lib/cache';
import { normalizeSearchText } from '@/lib/format';
import type {
  CollectionSummary,
  FaqCategory,
  FaqItem,
  FragranceFamily,
  NoteItem,
  PerfumeProduct,
  PolicyDocument,
  SearchResponsePayload,
  StoreConfig,
} from '@/types/domain';

interface MockDatabase {
  storeConfig: StoreConfig;
  fragranceFamilies: FragranceFamily[];
  collections: CollectionSummary[];
  products: PerfumeProduct[];
  search: {
    trendingQueries: string[];
    aliases: Record<string, string[]>;
    similarToIndex: Array<{
      famousName: string;
      famousHouse: string;
      keywords: string[];
      matchedProductSlug: string;
      matchedProductNameFa: string;
      similarityPercent: number;
    }>;
  };
  faq: {
    categories: FaqCategory[];
    items: FaqItem[];
  };
  policies: Record<string, PolicyDocument>;
}

export interface LiveVariantInventory {
  variantId: string;
  priceToman: number;
  compareAtPriceToman: number | null;
  inStock: boolean;
  stockCount: number;
}

const db = rawDb as unknown as MockDatabase;

export async function getStoreConfig(): Promise<StoreConfig> {
  'use cache';
  cacheLife(CACHE_PROFILES.home);
  cacheTag(CACHE_TAGS.home());

  return db.storeConfig;
}

export async function getFragranceFamilies(): Promise<FragranceFamily[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.families(), CACHE_TAGS.catalogFacets());

  return db.fragranceFamilies;
}

export async function getCollections(): Promise<CollectionSummary[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.collections());

  return db.collections;
}

export async function getAllProducts(): Promise<PerfumeProduct[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.perfumes(), CACHE_TAGS.catalogBase());

  return db.products;
}

export async function getProductBySlug(
  slug: string,
): Promise<PerfumeProduct | null> {
  'use cache';
  cacheLife(CACHE_PROFILES.product);
  cacheTag(CACHE_TAGS.perfumes(), CACHE_TAGS.perfume(slug));

  return db.products.find((product) => product.slug === slug) ?? null;
}

export async function getCollectionSiblings(
  collectionSlug: string,
  excludeSlug: string,
): Promise<PerfumeProduct[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.perfumes(), CACHE_TAGS.collection(collectionSlug));

  return db.products.filter(
    (product) =>
      product.collectionSlug === collectionSlug && product.slug !== excludeSlug,
  );
}

export async function getTrendingSearchQueries(): Promise<string[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.home);
  cacheTag(CACHE_TAGS.home());

  return db.search.trendingQueries;
}

export async function getFaqData(): Promise<{
  categories: FaqCategory[];
  items: FaqItem[];
}> {
  'use cache';
  cacheLife(CACHE_PROFILES.editorial);
  cacheTag(CACHE_TAGS.faq());

  return db.faq;
}

export async function getPolicyBySlug(
  slug: string,
): Promise<PolicyDocument | null> {
  'use cache';
  cacheLife(CACHE_PROFILES.static);
  cacheTag(CACHE_TAGS.policies(), CACHE_TAGS.policy(slug));

  return db.policies[slug] ?? null;
}

export async function getAllPolicySlugs(): Promise<string[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.static);
  cacheTag(CACHE_TAGS.policies());

  return Object.keys(db.policies);
}

/**
 * Pure search helper supporting Persian, Latin, Finglish aliases,
 * olfactory notes, collections, and "شبیه به..." famous perfume lookups.
 */
export function searchMockCatalog(rawQuery: string): SearchResponsePayload {
  const query = normalizeSearchText(rawQuery);

  if (!query) {
    return {
      query: '',
      totalProducts: 0,
      products: [],
      collections: [],
      notes: [],
      similarTo: [],
    };
  }

  const matchedProducts = db.products.filter((product) => {
    const aliases = db.search.aliases[product.slug] ?? [];
    const noteNames = [
      ...product.olfactoryTimeline.top.notes,
      ...product.olfactoryTimeline.heart.notes,
      ...product.olfactoryTimeline.base.notes,
    ].map((note) => note.nameFa);

    const searchableFields = [
      product.nameEn,
      product.nameFa,
      product.subtitleFa,
      product.collectionNameFa,
      ...product.families,
      ...product.keyNotes,
      ...noteNames,
      ...aliases,
    ].map(normalizeSearchText);

    return searchableFields.some((field) => field.includes(query));
  });

  const matchedCollections = db.collections.filter((collection) => {
    const fields = [collection.nameFa, collection.nameEn, collection.slug].map(
      normalizeSearchText,
    );
    return fields.some((field) => field.includes(query));
  });

  const noteMap = new Map<string, NoteItem>();

  for (const product of matchedProducts) {
    const allNotes = [
      ...product.olfactoryTimeline.top.notes,
      ...product.olfactoryTimeline.heart.notes,
      ...product.olfactoryTimeline.base.notes,
    ];

    for (const note of allNotes) {
      if (!noteMap.has(note.slug)) {
        noteMap.set(note.slug, note);
      }
    }
  }

  const matchedSimilarTo = db.search.similarToIndex
    .filter((entry) => {
      const fields = [
        entry.famousName,
        entry.famousHouse,
        entry.matchedProductNameFa,
        entry.matchedProductSlug,
        ...entry.keywords,
      ].map(normalizeSearchText);

      return fields.some((field) => field.includes(query));
    })
    .map((entry) => ({
      famousName: entry.famousName,
      famousHouse: entry.famousHouse,
      matchedProductSlug: entry.matchedProductSlug,
      matchedProductNameFa: entry.matchedProductNameFa,
      similarityPercent: entry.similarityPercent,
    }));

  // Also surface products matched via "similar to" famous perfume queries
  const productMap = new Map(
    matchedProducts.map((product) => [product.slug, product]),
  );

  for (const similar of matchedSimilarTo) {
    if (!productMap.has(similar.matchedProductSlug)) {
      const found = db.products.find(
        (item) => item.slug === similar.matchedProductSlug,
      );
      if (found) {
        productMap.set(found.slug, found);
      }
    }
  }

  const finalProducts = Array.from(productMap.values());

  return {
    query: rawQuery.trim(),
    totalProducts: finalProducts.length,
    products: finalProducts.slice(0, 6).map((product) => ({
      slug: product.slug,
      nameEn: product.nameEn,
      nameFa: product.nameFa,
      gender: product.gender,
      collectionNameFa: product.collectionNameFa,
      priceToman: product.priceToman,
      image: product.images.primary,
    })),
    collections: matchedCollections.slice(0, 3),
    notes: Array.from(noteMap.values()).slice(0, 6),
    similarTo: matchedSimilarTo.slice(0, 3),
  };
}

export async function getAllProductSlugs(): Promise<string[]> {
  'use cache';
  cacheLife(CACHE_PROFILES.catalog);
  cacheTag(CACHE_TAGS.perfumes());

  return db.products.map((product) => product.slug);
}

// Intentionally uncached: runs at request time inside <Suspense>
export async function getLiveProductInventory(
  slug: string,
): Promise<LiveVariantInventory[]> {
  await connection();

  const product = db.products.find((item) => item.slug === slug);
  if (!product) {
    return [];
  }

  return product.variants.map((variant) => ({
    variantId: variant.id,
    priceToman: variant.priceToman,
    compareAtPriceToman: variant.compareAtPriceToman,
    inStock: variant.inStock,
    stockCount: variant.stockCount,
  }));
}
