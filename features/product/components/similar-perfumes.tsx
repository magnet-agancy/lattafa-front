import Link from 'next/link';

import { ProductCard } from '@/components/shared/product-card';
import { formatNumberFa, toPersianDigits } from '@/lib/format';
import type { PerfumeProduct } from '@/types/domain';

interface SimilarPerfumesProps {
  product: PerfumeProduct;
  collectionSiblings: PerfumeProduct[];
}

export function SimilarPerfumes({
  product,
  collectionSiblings,
}: SimilarPerfumesProps) {
  const rankedFamous = [...product.similarFamous]
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3);

  return (
    <div className="space-y-16 pb-14 lg:space-y-24 lg:pb-24">
      {/* Top 3 Ranked Similar Famous Fragrances */}
      {rankedFamous.length > 0 ? (
        <section
          aria-labelledby="similar-famous-heading"
          className="border-y border-line bg-sand/40 py-14 lg:py-20"
        >
          <div className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6 lg:px-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
                  یادآور عطرهای مشهور
                </p>
                <h2
                  id="similar-famous-heading"
                  className="text-2xl font-semibold text-ink lg:text-[28px]"
                >
                  اگر این‌ها را دوست دارید، {product.nameFa} را هم دوست خواهید
                  داشت
                </h2>
              </div>

              <span className="text-xs font-medium text-gold-text">
                با کسری از قیمت
              </span>
            </div>

            <ol
              className={
                rankedFamous.length === 1
                  ? 'grid max-w-lg gap-5'
                  : rankedFamous.length === 2
                    ? 'grid gap-5 md:grid-cols-2'
                    : 'grid gap-5 md:grid-cols-3'
              }
            >
              {rankedFamous.map((item) => (
                <li
                  key={`${item.rank}-${item.name}`}
                  className="flex flex-col justify-between space-y-5 border border-line bg-cream p-6"
                >
                  <div className="space-y-1">
                    {rankedFamous.length > 1 ? (
                      <span className="inline-block border border-line bg-sand px-2 py-0.5 text-[11px] font-semibold text-ink">
                        رتبه {formatNumberFa(item.rank)}
                      </span>
                    ) : null}

                    <h3
                      dir="ltr"
                      className="pt-1 text-start font-display text-2xl font-medium text-ink"
                    >
                      {item.name}
                    </h3>
                    <p
                      dir="ltr"
                      className="text-start text-xs text-muted-foreground"
                    >
                      {item.house}
                    </p>
                  </div>

                  <p className="border-t border-line/70 pt-3.5 text-xs leading-6 text-ink-2">
                    <span className="font-semibold text-ink">مشترک: </span>
                    {item.sharedNotesFa}
                  </p>
                </li>
              ))}
            </ol>

            <p className="text-xs text-muted-foreground">
              نام عطرها و برندهای دیگر صرفاً برای توصیف رایحه آمده است. لطافه هیچ
              وابستگی‌ای به این برندها ندارد.
            </p>
          </div>
        </section>
      ) : null}

      {/* Same-Collection Siblings */}
      {collectionSiblings.length > 0 ? (
        <section
          aria-labelledby="collection-siblings-heading"
          className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6 lg:px-16"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
                {product.collectionNameFa}
              </p>
              <h2
                id="collection-siblings-heading"
                className="text-2xl font-semibold text-ink lg:text-[32px]"
              >
                عطرهای مشابه لطافه
              </h2>
            </div>

            <Link
              href={`/shop?collection=${encodeURIComponent(product.collectionSlug)}`}
              className="text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink sm:text-sm"
            >
              مشاهده کل کالکشن
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {collectionSiblings.slice(0, 4).map((sibling) => (
              <ProductCard key={sibling.id} product={sibling} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
