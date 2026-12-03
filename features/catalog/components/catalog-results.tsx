import Link from 'next/link';
import type { SearchParams } from 'nuqs/server';

import { ProductCard } from '@/components/shared/product-card';
import { CatalogToolbar } from '@/features/catalog/components/catalog-toolbar';
import type { CatalogFacets } from '@/features/catalog/data/queries';
import { filterProducts } from '@/features/catalog/data/queries';
import {
  catalogSearchParamsCache,
  serializeCatalogParams,
} from '@/features/catalog/search-params';
import { formatNumberFa } from '@/lib/format';
import { getAllProducts } from '@/lib/mock-api';

interface CatalogResultsProps {
  searchParams: Promise<SearchParams>;
  facets: CatalogFacets;
}

export async function CatalogResults({
  searchParams,
  facets,
}: CatalogResultsProps) {
  const [filters, allProducts] = await Promise.all([
    catalogSearchParamsCache.parse(searchParams),
    getAllProducts(),
  ]);

  const { items, visibleCount, totalCount, totalPages, currentPage } =
    filterProducts(allProducts, filters);

  const fallbackRecommendations = allProducts
    .filter((product) => ['khamrah', 'yara', 'asad'].includes(product.slug))
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <CatalogToolbar facets={facets} totalCount={totalCount} />

      {items.length === 0 ? (
        <div className="space-y-10 border border-line bg-cream px-6 py-12 text-center">
          <div className="mx-auto max-w-md space-y-3">
            <h2 className="text-xl font-semibold text-ink">
              عطری با این ترکیب پیدا نشد
            </h2>
            <p className="text-sm leading-7 text-muted-foreground">
              یکی از فیلترها را بردارید یا همه فیلترها را پاک کنید تا دوباره کل
              مجموعه نمایش داده شود.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-ink px-7 py-3 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
              >
                پاک کردن فیلترها
              </Link>
            </div>
          </div>

          {fallbackRecommendations.length > 0 ? (
            <div className="space-y-5 border-t border-line pt-8 text-start">
              <h3 className="text-center text-sm font-semibold text-ink">
                شاید این‌ها را دوست داشته باشید
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
                {fallbackRecommendations.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
            {items.map((product, index) => (
              <li key={product.id}>
                <ProductCard product={product} eager={index < 3} />
              </li>
            ))}
          </ul>

          {/* Crawlable Load More + Progress Indicator */}
          <div className="flex flex-col items-center gap-4 border-t border-line pt-8">
            <p className="text-xs text-muted-foreground">
              نمایش {formatNumberFa(visibleCount)} از{' '}
              {formatNumberFa(totalCount)} عطر
            </p>

            <div className="h-[2px] w-40 bg-line">
              <div
                className="h-full bg-ink transition-all"
                style={{
                  width: `${Math.min(100, Math.round((visibleCount / Math.max(1, totalCount)) * 100))}%`,
                }}
              />
            </div>

            {currentPage < totalPages ? (
              <Link
                href={serializeCatalogParams('/shop', {
                  ...filters,
                  page: currentPage + 1,
                })}
                scroll={false}
                className="inline-flex items-center justify-center border border-ink bg-cream px-8 py-3 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                نمایش بیشتر
              </Link>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

export function CatalogResultsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="h-12 animate-pulse bg-sand" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <div className="aspect-[4/5] animate-pulse bg-sand" />
            <div className="h-4 w-28 animate-pulse bg-sand" />
            <div className="h-3 w-20 animate-pulse bg-sand" />
          </div>
        ))}
      </div>
    </div>
  );
}
