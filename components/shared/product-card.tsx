import { Star } from 'lucide-react';
import Link from 'next/link';

import { AtelierImage } from '@/components/shared/atelier-image';
import { QuickAddButton } from '@/components/shared/quick-add-button';
import { WishlistToggleButton } from '@/components/shared/wishlist-toggle-button';
import { GENDER_LABELS, SEASON_LABELS } from '@/lib/constants';
import { formatToman, toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { PerfumeProduct } from '@/types/domain';

interface ProductCardProps {
  product: PerfumeProduct;
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const seasonSummary = product.seasons
    .slice(0, 2)
    .map((season) => SEASON_LABELS[season])
    .join(' · ');

  const hasHoverImage =
    Boolean(product.images.hover) &&
    product.images.hover !== product.images.primary;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Link
          href={`/perfumes/${product.slug}`}
          className={cn(
            'relative block h-full w-full',
            !product.inStock ? 'opacity-60 grayscale-[35%]' : '',
          )}
          aria-label={`مشاهده ${product.nameFa}`}
        >
          {/* Primary Bottle Image */}
          <div className="absolute inset-0">
            <AtelierImage
              src={product.images.primary}
              alt={`${product.nameFa} — ${product.nameEn}`}
              placeholderLabel={`bottle · ${product.nameEn}`}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={eager}
              className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
            />
          </div>

          {/* Hover Lifestyle Image Overlay */}
          {hasHoverImage ? (
            <div
              aria-hidden={true}
              className="pointer-events-none absolute inset-0 bg-sand opacity-0 transition-opacity duration-500 ease-[var(--ease-atelier)] group-hover:opacity-100"
            >
              <AtelierImage
                src={product.images.hover}
                alt=""
                placeholderLabel={`lifestyle · ${product.nameEn}`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
              />
            </div>
          ) : null}
        </Link>

        {/* Top-start badge: Out-of-stock takes priority on all viewports */}
        {!product.inStock ? (
          <div className="pointer-events-none absolute start-3 top-3">
            <span className="border border-line bg-cream/95 px-2.5 py-1 text-[11px] font-medium text-ink-2">
              ناموجود
            </span>
          </div>
        ) : product.badges.length > 0 ? (
          <div className="pointer-events-none absolute start-3 top-3 flex flex-wrap gap-1.5">
            {product.badges.slice(0, 1).map((badge) => {
              const isSale = badge.includes('تخفیف');

              return (
                <span
                  key={badge}
                  className={
                    isSale
                      ? 'bg-sale px-2 py-1 text-[11px] font-medium text-cream'
                      : 'bg-ink px-2 py-1 text-[11px] font-medium text-cream'
                  }
                >
                  {badge}
                </span>
              );
            })}
          </div>
        ) : null}

        {/* Global Wishlist Heart Toggle */}
        <WishlistToggleButton
          slug={product.slug}
          nameFa={product.nameFa}
          className="absolute end-2 top-2"
        />

        {/* Mobile Square "+" Quick-Add Button */}
        {product.inStock ? (
          <div className="absolute end-3 bottom-3 lg:hidden">
            <QuickAddButton product={product} variant="icon" />
          </div>
        ) : null}

        {/* Desktop Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 hidden opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 lg:block">
          <QuickAddButton product={product} variant="bar" />
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between space-y-2">
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <Link
              href={`/perfumes/${product.slug}`}
              className={cn(
                'font-display text-lg leading-tight font-medium transition-colors hover:text-gold-text',
                product.inStock ? 'text-ink' : 'text-muted-foreground',
              )}
              dir="ltr"
            >
              {product.nameEn}
            </Link>

            <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
              <span>{toPersianDigits(product.rating.average.toFixed(1))}</span>
              <Star aria-hidden={true} className="size-3 fill-gold text-gold" />
            </span>
          </div>

          <p className="text-sm font-medium text-ink-2">{product.nameFa}</p>

          <p className="text-xs text-muted-foreground">
            {GENDER_LABELS[product.gender]}
            {seasonSummary ? ` · ${seasonSummary}` : ''}
          </p>
        </div>

        {/* Price or Out-of-Stock Row */}
        <div className="flex items-baseline gap-2 pt-1">
          {product.inStock ? (
            <>
              <span className="text-sm font-semibold text-ink">
                {formatToman(product.priceToman)}
              </span>

              {product.compareAtPriceToman ? (
                <span className="text-xs text-muted-foreground line-through">
                  {formatToman(product.compareAtPriceToman)}
                </span>
              ) : null}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <span
                aria-hidden={true}
                className="size-1.5 rounded-full bg-muted-foreground/60"
              />
              <span>ناموجود</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
