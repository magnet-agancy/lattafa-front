'use client';

import Link from 'next/link';

import { ProductCard } from '@/components/shared/product-card';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { useWishlistStore } from '@/stores/wishlist-store';
import type { PerfumeProduct } from '@/types/domain';

interface WishlistGridClientProps {
  allProducts: PerfumeProduct[];
}

export function WishlistGridClient({ allProducts }: WishlistGridClientProps) {
  const isHydrated = useIsHydrated();
  const slugs = useWishlistStore((state) => state.slugs);

  const visibleProducts = isHydrated
    ? slugs
        .map((slug) => allProducts.find((item) => item.slug === slug))
        .filter((item): item is PerfumeProduct => item !== undefined)
    : [];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        علاقه‌مندی‌ها
      </h1>

      {!isHydrated ? (
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="aspect-[4/5] animate-pulse bg-sand" />
          ))}
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="space-y-4 border border-line bg-white p-10 text-center">
          <p className="text-sm text-ink-2">
            لیست علاقه‌مندی‌های شما خالی است.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-ink px-6 py-2.5 text-xs font-medium text-cream hover:bg-ink-2"
          >
            مشاهده عطرها
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
