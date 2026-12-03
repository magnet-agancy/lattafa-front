// features/account/components/wishlist-grid-client.tsx
'use client';

import { Heart } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { formatToman } from '@/lib/format';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { useCartStore } from '@/stores/cart-store';
import { useWishlistStore } from '@/stores/wishlist-store';
import type { PerfumeProduct } from '@/types/domain';

interface WishlistGridClientProps {
  allProducts: PerfumeProduct[];
}

export function WishlistGridClient({ allProducts }: WishlistGridClientProps) {
  const isHydrated = useIsHydrated();
  const slugs = useWishlistStore((state) => state.slugs);
  const removeSlug = useWishlistStore((state) => state.removeSlug);
  const addItem = useCartStore((state) => state.addItem);

  const visibleProducts = isHydrated
    ? slugs
        .map((slug) => allProducts.find((item) => item.slug === slug))
        .filter((item): item is PerfumeProduct => item !== undefined)
    : [];

  function handleAddToCart(product: PerfumeProduct) {
    const variant = product.variants[0];
    if (!variant || !product.inStock) {
      toast('این محصول در حال حاضر ناموجود است');
      return;
    }

    addItem({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      nameEn: product.nameEn,
      nameFa: product.nameFa,
      variantLabelFa: `${variant.labelFa} · ${variant.sublabelFa}`,
      priceToman: variant.priceToman,
      image: product.images.primary,
    });
    toast(`${product.nameFa} به سبد اضافه شد`);
  }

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
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between gap-3"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Link
                    href={`/perfumes/${product.slug}`}
                    className="block h-full w-full"
                  >
                    <AtelierImage
                      src={product.images.primary}
                      alt={product.nameFa}
                      placeholderLabel={product.nameEn}
                      sizes="(max-width: 1024px) 50vw, 22vw"
                    />
                  </Link>

                  <button
                    type="button"
                    aria-label={`حذف ${product.nameFa} از علاقه‌مندی‌ها`}
                    onClick={() => {
                      removeSlug(product.slug);
                      toast(`${product.nameFa} از علاقه‌مندی‌ها حذف شد`);
                    }}
                    className="absolute end-3 top-3 inline-flex size-8 cursor-pointer items-center justify-center text-ink transition-transform hover:scale-110"
                  >
                    <Heart
                      aria-hidden={true}
                      className="size-4 fill-ink text-ink"
                    />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    href={`/perfumes/${product.slug}`}
                    dir="ltr"
                    className="block text-end font-display text-lg font-medium text-ink hover:text-gold-text"
                  >
                    {product.nameEn}
                  </Link>
                  <p className="text-start text-xs font-semibold text-ink">
                    {formatToman(product.priceToman)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                className="h-10 w-full cursor-pointer border border-ink bg-cream text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                افزودن به سبد
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
