'use client';

import { Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { QuantityStepper } from '@/components/ui/number-field';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatNumberFa, formatToman } from '@/lib/format';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { useCartStore } from '@/stores/cart-store';
import { useUiStore } from '@/stores/ui-store';
import type { PerfumeProduct } from '@/types/domain';

interface MiniCartSheetProps {
  freeShippingThresholdToman: number;
  giftWrapPriceToman: number;
  upsellProducts: PerfumeProduct[];
}

export function MiniCartSheet({
  freeShippingThresholdToman,
  giftWrapPriceToman,
  upsellProducts,
}: MiniCartSheetProps) {
  const isHydrated = useIsHydrated();
  const miniCartOpen = useUiStore((state) => state.miniCartOpen);
  const setMiniCartOpen = useUiStore((state) => state.setMiniCartOpen);

  const items = useCartStore((state) => state.items);
  const giftWrap = useCartStore((state) => state.giftWrap);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const addItem = useCartStore((state) => state.addItem);

  const safeItems = isHydrated ? items : [];
  const totalCount = safeItems.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSubtotal = safeItems.reduce(
    (sum, item) => sum + item.priceToman * item.quantity,
    0,
  );
  const totalWithGiftWrap =
    itemsSubtotal + (giftWrap && safeItems.length > 0 ? giftWrapPriceToman : 0);

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThresholdToman - itemsSubtotal,
  );
  const shippingProgress = Math.min(
    100,
    Math.round((itemsSubtotal / Math.max(1, freeShippingThresholdToman)) * 100),
  );

  const cartSlugs = new Set(safeItems.map((item) => item.slug));
  const filteredUpsells = upsellProducts
    .filter((product) => !cartSlugs.has(product.slug) && product.inStock)
    .slice(0, 4);

  function handleAddUpsell(product: PerfumeProduct) {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) {
      return;
    }

    addItem({
      productId: product.id,
      variantId: defaultVariant.id,
      slug: product.slug,
      nameEn: product.nameEn,
      nameFa: product.nameFa,
      variantLabelFa: `${defaultVariant.labelFa} · ${defaultVariant.sublabelFa}`,
      priceToman: defaultVariant.priceToman,
      image: product.images.primary,
    });
    toast(`${product.nameFa} به سبد اضافه شد`);
  }

  return (
    <Sheet open={miniCartOpen} onOpenChange={setMiniCartOpen}>
      <SheetContent
        side="left"
        className="flex h-dvh w-full max-w-[420px] flex-col overflow-hidden border-e border-line bg-cream p-0 shadow-[var(--shadow-floating)]"
      >
        <SheetHeader className="shrink-0 border-b border-line px-6 py-4 text-start">
          <SheetTitle className="text-base font-semibold text-ink">
            سبد خرید ({formatNumberFa(totalCount)})
          </SheetTitle>
        </SheetHeader>

        {/* Free Shipping Progress */}
        {safeItems.length > 0 ? (
          <div className="shrink-0 space-y-2 border-b border-line bg-sand/50 px-6 py-3">
            <p className="text-xs text-ink-2">
              {remainingForFreeShipping === 0
                ? 'ارسال شما با پست و تیپاکس رایگان است'
                : `${formatToman(remainingForFreeShipping)} دیگر تا ارسال رایگان با پست و تیپاکس`}
            </p>
            <div className="h-[3px] w-full bg-line">
              <div
                className="h-full bg-gold-text transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        ) : null}

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-6 py-5">
          {safeItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-5 py-10 text-center">
              <div className="flex size-14 items-center justify-center border border-line bg-sand/50 text-gold-text">
                <ShoppingBag
                  aria-hidden={true}
                  className="size-6 stroke-[1.5]"
                />
              </div>

              <div className="space-y-2">
                <p className="text-base font-semibold text-ink">
                  سبد شما خالی است
                </p>
                <p className="max-w-xs text-xs leading-6 text-muted-foreground">
                  از پرفروش‌ها شروع کنید یا با عطریاب در کمتر از یک دقیقه عطر
                  مناسب خودتان را پیدا کنید.
                </p>
              </div>

              <div className="flex w-full max-w-xs flex-col gap-2.5">
                <Link
                  href="/shop?sort=best"
                  onClick={() => setMiniCartOpen(false)}
                  className="bg-ink py-3 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
                >
                  مشاهده پرفروش‌ها
                </Link>
                <Link
                  href="/scent-finder"
                  onClick={() => setMiniCartOpen(false)}
                  className="border border-ink py-3 text-xs font-medium text-ink transition-colors hover:bg-sand"
                >
                  عطریاب
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <ul className="divide-y divide-line">
                {safeItems.map((item) => (
                  <li
                    key={item.variantId}
                    className="flex items-start gap-3.5 py-4 first:pt-0"
                  >
                    <Link
                      href={`/perfumes/${item.slug}`}
                      onClick={() => setMiniCartOpen(false)}
                      className="relative size-20 shrink-0 overflow-hidden border border-line bg-sand"
                    >
                      <AtelierImage
                        src={item.image}
                        alt={item.nameFa}
                        placeholderLabel={item.nameEn.slice(0, 1)}
                        sizes="80px"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      {/* Delete button on its own top row */}
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="cursor-pointer text-[11px] leading-none text-muted-foreground underline underline-offset-4 transition-colors hover:text-sale"
                        >
                          حذف
                        </button>
                      </div>

                      {/* Full-width product title & variant */}
                      <div className="space-y-0.5">
                        <Link
                          href={`/perfumes/${item.slug}`}
                          onClick={() => setMiniCartOpen(false)}
                          dir="ltr"
                          className="block text-start font-display text-lg leading-snug font-medium text-ink hover:text-gold-text"
                        >
                          {item.nameEn}
                        </Link>
                        <p className="text-xs leading-5 text-muted-foreground">
                          {item.nameFa} · {item.variantLabelFa}
                        </p>
                      </div>

                      {/* Bottom row: Stepper + single-line price */}
                      <div className="flex flex-col items-center justify-between gap-2 pt-1">
                        <QuantityStepper
                          size="sm"
                          value={item.quantity}
                          min={1}
                          max={10}
                          onValueChange={(next) =>
                            updateQuantity(item.variantId, next)
                          }
                        />

                        <span className="text-xs font-semibold whitespace-nowrap text-ink sm:text-sm">
                          {formatToman(item.priceToman * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Upsells ("با این‌ها کامل کنید") */}
              {filteredUpsells.length > 0 ? (
                <div className="space-y-3 border-t border-line pt-6">
                  <h3 className="text-xs font-semibold text-muted-foreground">
                    با این‌ها کامل کنید
                  </h3>

                  <div className="grid grid-cols-1 gap-3">
                    {filteredUpsells.slice(0, 2).map((product) => (
                      <div
                        key={product.id}
                        className="flex flex-col justify-between gap-2 border border-line bg-white p-2.5"
                      >
                        <div className="flex items-center gap-2">
                          <div className="relative size-10 shrink-0 overflow-hidden bg-sand">
                            <AtelierImage
                              src={product.images.primary}
                              alt={product.nameFa}
                              placeholderLabel={product.nameEn.slice(0, 1)}
                              sizes="40px"
                            />
                          </div>
                          <div className="min-w-0">
                            <p
                              dir="ltr"
                              className="truncate text-start font-display text-sm font-medium text-ink"
                            >
                              {product.nameEn}
                            </p>
                            <p className="text-[11px] font-medium text-ink-2">
                              {formatToman(product.priceToman)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddUpsell(product)}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-1 border border-line bg-cream py-1.5 text-[11px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                        >
                          <Plus aria-hidden={true} className="size-3" />
                          <span>افزودن</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {safeItems.length > 0 ? (
          <div className="shrink-0 space-y-3 border-t border-line bg-white px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-ink">جمع</span>
              <span className="text-lg font-semibold text-ink">
                {formatToman(totalWithGiftWrap)}
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              هزینه ارسال در مرحله بعد محاسبه می‌شود.
            </p>

            <Link
              href="/checkout"
              onClick={() => setMiniCartOpen(false)}
              className="block w-full bg-ink py-3.5 text-center text-sm font-medium text-cream transition-colors hover:bg-ink-2"
            >
              تسویه حساب
            </Link>

            <Link
              href="/cart"
              onClick={() => setMiniCartOpen(false)}
              className="block w-full py-1 text-center text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
            >
              مشاهده سبد کامل
            </Link>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
