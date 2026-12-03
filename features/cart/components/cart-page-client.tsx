'use client';

import { ShoppingBag, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { ProductCard } from '@/components/shared/product-card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { QuantityStepper } from '@/components/ui/number-field';
import { Textarea } from '@/components/ui/textarea';
import { formatNumberFa, formatToman, toPersianDigits } from '@/lib/format';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import type { CartItem } from '@/stores/cart-store';
import { useCartStore } from '@/stores/cart-store';
import type { PerfumeProduct } from '@/types/domain';

interface CartPageClientProps {
  freeShippingThresholdToman: number;
  giftWrapPriceToman: number;
  recommendedProducts: PerfumeProduct[];
}

export function CartPageClient({
  freeShippingThresholdToman,
  giftWrapPriceToman,
  recommendedProducts,
}: CartPageClientProps) {
  const isHydrated = useIsHydrated();

  const items = useCartStore((state) => state.items);
  const savedForLater = useCartStore((state) => state.savedForLater);
  const giftWrap = useCartStore((state) => state.giftWrap);
  const giftNote = useCartStore((state) => state.giftNote);
  const couponCode = useCartStore((state) => state.couponCode);
  const couponPercent = useCartStore((state) => state.couponPercent);

  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const saveForLater = useCartStore((state) => state.saveForLater);
  const moveToCart = useCartStore((state) => state.moveToCart);
  const removeSavedItem = useCartStore((state) => state.removeSavedItem);
  const setGiftWrap = useCartStore((state) => state.setGiftWrap);
  const setGiftNote = useCartStore((state) => state.setGiftNote);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const clearCoupon = useCartStore((state) => state.clearCoupon);

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [pendingRemoval, setPendingRemoval] = useState<CartItem | null>(null);

  const safeItems = isHydrated ? items : [];
  const safeSaved = isHydrated ? savedForLater : [];

  const totalCount = safeItems.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSubtotal = safeItems.reduce(
    (sum, item) => sum + item.priceToman * item.quantity,
    0,
  );
  const discountAmount = Math.round((itemsSubtotal * couponPercent) / 100);
  const giftWrapCost =
    giftWrap && safeItems.length > 0 ? giftWrapPriceToman : 0;
  const payableTotal = Math.max(
    0,
    itemsSubtotal - discountAmount + giftWrapCost,
  );

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThresholdToman - itemsSubtotal,
  );
  const shippingProgress = Math.min(
    100,
    Math.round((itemsSubtotal / Math.max(1, freeShippingThresholdToman)) * 100),
  );

  function handleApplyCoupon(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = applyCoupon(couponInput);
    setCouponFeedback(result.messageFa);
    if (result.ok) {
      setCouponInput('');
      toast(result.messageFa);
    }
  }

  function confirmRemoval() {
    if (!pendingRemoval) {
      return;
    }
    removeItem(pendingRemoval.variantId);
    toast(`${pendingRemoval.nameFa} از سبد حذف شد`);
    setPendingRemoval(null);
  }

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-12 sm:px-6 lg:px-16">
        <div className="h-9 w-40 animate-pulse bg-sand" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="h-72 animate-pulse bg-sand lg:col-span-8" />
          <div className="h-72 animate-pulse bg-sand lg:col-span-4" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-10 sm:px-6 lg:px-16 lg:py-14">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
          سبد خرید {totalCount > 0 ? `(${formatNumberFa(totalCount)})` : ''}
        </h1>

        {safeItems.length > 0 ? (
          <div className="max-w-xl space-y-2 pt-2">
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
      </div>

      {safeItems.length === 0 ? (
        <section className="mx-auto max-w-lg space-y-6 border border-line bg-white px-6 py-14 text-center">
          <div className="mx-auto flex size-16 items-center justify-center border border-line bg-cream text-gold-text">
            <ShoppingBag aria-hidden={true} className="size-7 stroke-[1.5]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-ink">سبد شما خالی است</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              از پرفروش‌ها شروع کنید یا با عطریاب عطر مناسب خودتان را پیدا کنید.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/shop?sort=best"
              className="bg-ink px-8 py-3 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
            >
              مشاهده پرفروش‌ها
            </Link>
            <Link
              href="/scent-finder"
              className="border border-ink px-8 py-3 text-sm font-medium text-ink transition-colors hover:bg-sand"
            >
              عطریاب
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Cart Items + Gift Wrap */}
          <div className="space-y-8 lg:col-span-8">
            <div className="hidden grid-cols-[1fr_140px_140px] border-b border-line pb-3 text-xs font-medium text-muted-foreground sm:grid">
              <span>محصول</span>
              <span className="text-center">تعداد</span>
              <span className="text-end">قیمت</span>
            </div>

            <ul className="divide-y divide-line border-b border-line">
              {safeItems.map((item) => (
                <li
                  key={item.variantId}
                  className="grid gap-4 py-6 sm:grid-cols-[1fr_140px_140px] sm:items-center"
                >
                  {/* Product Cell */}
                  <div className="flex gap-4">
                    <Link
                      href={`/perfumes/${item.slug}`}
                      className="relative size-24 shrink-0 overflow-hidden border border-line bg-sand"
                    >
                      <AtelierImage
                        src={item.image}
                        alt={item.nameFa}
                        placeholderLabel={item.nameEn.slice(0, 1)}
                        sizes="96px"
                      />
                    </Link>

                    <div className="flex flex-col justify-between gap-2">
                      <div>
                        <Link
                          href={`/perfumes/${item.slug}`}
                          dir="ltr"
                          className="block text-start font-display text-xl font-medium text-ink hover:text-gold-text"
                        >
                          {item.nameEn}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {item.nameFa} · {item.variantLabelFa}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          قیمت واحد: {formatToman(item.priceToman)}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            saveForLater(item.variantId);
                            toast(`${item.nameFa} برای بعد ذخیره شد`);
                          }}
                          className="cursor-pointer text-ink-2 underline underline-offset-4 hover:text-ink"
                        >
                          ذخیره برای بعد
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingRemoval(item)}
                          className="cursor-pointer text-muted-foreground underline underline-offset-4 hover:text-sale"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Stepper Cell */}
                  <div className="flex items-center justify-between sm:justify-center">
                    <span className="text-xs text-muted-foreground sm:hidden">
                      تعداد
                    </span>
                    <QuantityStepper
                      value={item.quantity}
                      min={1}
                      max={10}
                      onValueChange={(next) =>
                        updateQuantity(item.variantId, next)
                      }
                    />
                  </div>

                  {/* Line Total Cell */}
                  <div className="flex items-center justify-between sm:justify-end">
                    <span className="text-xs text-muted-foreground sm:hidden">
                      جمع
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {formatToman(item.priceToman * item.quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Gift Wrap & Handwritten Card Note */}
            <div className="space-y-4 border border-line bg-white p-5">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="flex items-center gap-3 text-sm font-medium text-ink">
                  <Checkbox
                    checked={giftWrap}
                    onCheckedChange={(checked) => setGiftWrap(checked === true)}
                  />
                  <span>بسته‌بندی هدیه لطافه</span>
                </span>
                <span className="text-xs font-medium text-gold-text">
                  +{formatToman(giftWrapPriceToman)}
                </span>
              </label>

              {giftWrap ? (
                <div className="space-y-1.5 pt-1">
                  <label
                    htmlFor="cart-gift-note"
                    className="text-xs text-muted-foreground"
                  >
                    یادداشت هدیه (اختیاری) — روی کارت دست‌نویس چاپ می‌شود
                  </label>
                  <Textarea
                    id="cart-gift-note"
                    rows={2}
                    maxLength={180}
                    value={giftNote}
                    onChange={(event) => setGiftNote(event.target.value)}
                    placeholder="پیام کوتاه خود را بنویسید..."
                    className="bg-cream text-sm"
                  />
                </div>
              ) : null}
            </div>
          </div>

          {/* Sticky Order Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-line bg-white p-6">
              {/* Coupon Form */}
              <div className="space-y-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <Input
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value)}
                    placeholder="کد تخفیف (مثلاً BDAY15)"
                    className="h-10 bg-cream text-xs"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 cursor-pointer border border-ink bg-cream px-5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
                  >
                    اعمال
                  </button>
                </form>

                {couponCode ? (
                  <div className="flex items-center justify-between bg-sand/70 px-3 py-1.5 text-xs text-ink">
                    <span>
                      کد <strong dir="ltr">{couponCode}</strong> (
                      {toPersianDigits(couponPercent)}٪)
                    </span>
                    <button
                      type="button"
                      aria-label="حذف کد تخفیف"
                      onClick={() => {
                        clearCoupon();
                        setCouponFeedback(null);
                      }}
                      className="text-muted-foreground hover:text-sale"
                    >
                      <X aria-hidden={true} className="size-3.5" />
                    </button>
                  </div>
                ) : couponFeedback ? (
                  <p className="text-xs text-sale">{couponFeedback}</p>
                ) : null}
              </div>

              {/* Breakdown */}
              <dl className="space-y-3 border-y border-line py-5 text-sm">
                <div className="flex items-center justify-between text-ink-2">
                  <dt>جمع کالاها</dt>
                  <dd>{formatToman(itemsSubtotal)}</dd>
                </div>

                {discountAmount > 0 ? (
                  <div className="flex items-center justify-between text-success">
                    <dt>تخفیف ({toPersianDigits(couponPercent)}٪)</dt>
                    <dd>-{formatToman(discountAmount)}</dd>
                  </div>
                ) : null}

                {giftWrapCost > 0 ? (
                  <div className="flex items-center justify-between text-ink-2">
                    <dt>بسته‌بندی هدیه</dt>
                    <dd>{formatToman(giftWrapCost)}</dd>
                  </div>
                ) : null}

                <div className="flex items-center justify-between text-ink-2">
                  <dt>ارسال</dt>
                  <dd className="text-xs text-muted-foreground">
                    {remainingForFreeShipping === 0
                      ? 'رایگان (پست و تیپاکس)'
                      : 'محاسبه در مرحله بعد'}
                  </dd>
                </div>
              </dl>

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink">
                  مبلغ قابل پرداخت
                </span>
                <span className="text-xl font-semibold text-ink">
                  {formatToman(payableTotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-ink py-3.5 text-center text-sm font-medium text-cream transition-colors hover:bg-ink-2"
              >
                ادامه و تسویه حساب
              </Link>

              <p className="text-center text-[11px] text-muted-foreground">
                پرداخت امن زرین‌پال · ضمانت اصالت با کد یکتا و QR
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Saved For Later Section */}
      {safeSaved.length > 0 ? (
        <section className="space-y-5 border-t border-line pt-10">
          <h2 className="text-lg font-semibold text-ink">
            ذخیره برای بعد ({formatNumberFa(safeSaved.length)})
          </h2>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {safeSaved.map((item) => (
              <li
                key={item.variantId}
                className="flex flex-col justify-between gap-4 border border-line bg-white p-4"
              >
                <div className="flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden bg-sand">
                    <AtelierImage
                      src={item.image}
                      alt={item.nameFa}
                      placeholderLabel={item.nameEn.slice(0, 1)}
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      dir="ltr"
                      className="truncate text-start font-display text-base font-medium text-ink"
                    >
                      {item.nameEn}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.nameFa}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink">
                      {formatToman(item.priceToman)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      moveToCart(item.variantId);
                      toast(`${item.nameFa} به سبد منتقل شد`);
                    }}
                    className="flex-1 cursor-pointer bg-ink py-2 text-xs font-medium text-cream hover:bg-ink-2"
                  >
                    انتقال به سبد
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedItem(item.variantId)}
                    className="cursor-pointer border border-line px-3 py-2 text-xs text-muted-foreground hover:border-ink hover:text-sale"
                  >
                    حذف
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Upsell Recommendations */}
      {recommendedProducts.length > 0 ? (
        <section className="space-y-6 border-t border-line pt-12">
          <h2 className="text-xl font-semibold text-ink lg:text-2xl">
            پیشنهاد برای شما
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Remove Confirmation AlertDialog (Design System v0.1: max 440px, focus trap) */}
      <AlertDialog
        open={pendingRemoval !== null}
        onOpenChange={(open) => {
          if (!open) setPendingRemoval(null);
        }}
      >
        <AlertDialogContent className="max-w-[440px] border border-line bg-cream p-6 shadow-[var(--shadow-floating)]">
          <AlertDialogHeader className="text-start">
            <AlertDialogTitle className="text-base font-semibold text-ink">
              حذف از سبد؟
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs leading-6 text-ink-2">
              {pendingRemoval
                ? `آیا مطمئن هستید که می‌خواهید «${pendingRemoval.nameFa}» را از سبد خرید حذف کنید؟`
                : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-4 flex-row justify-end gap-3">
            <AlertDialogCancel className="mt-0 cursor-pointer border-ink bg-cream text-xs text-ink hover:bg-sand">
              انصراف
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmRemoval}
              className="cursor-pointer bg-ink text-xs text-cream hover:bg-ink-2"
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
