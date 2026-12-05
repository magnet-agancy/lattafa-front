'use client';

import {
  Check,
  Heart,
  Loader2,
  QrCode,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { QuantityStepper } from '@/components/ui/number-field';
import {
  formatNumberFa,
  formatPricePerMl,
  formatToman,
  toPersianDigits,
} from '@/lib/format';
import type { LiveVariantInventory } from '@/lib/mock-api';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';
import type { PerfumeProduct } from '@/types/domain';

interface ProductBuyBoxProps {
  product: PerfumeProduct;
  liveInventory: LiveVariantInventory[];
  giftWrapPriceToman: number;
}

export function ProductBuyBox({
  product,
  liveInventory,
  giftWrapPriceToman,
}: ProductBuyBoxProps) {
  const router = useRouter();
  const buyBoxRef = useRef<HTMLDivElement>(null);

  const addItem = useCartStore((state) => state.addItem);
  const setCartGiftWrap = useCartStore((state) => state.setGiftWrap);

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? '',
  );
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [addStatus, setAddStatus] = useState<'idle' | 'adding' | 'added'>(
    'idle',
  );
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [qrGuideOpen, setQrGuideOpen] = useState(false);

  const inventoryMap = new Map(
    liveInventory.map((entry) => [entry.variantId, entry]),
  );

  const baseVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ??
    product.variants[0];

  const liveVariant = baseVariant
    ? inventoryMap.get(baseVariant.id)
    : undefined;

  const currentPrice = liveVariant?.priceToman ?? baseVariant?.priceToman ?? 0;
  const compareAtPrice =
    liveVariant?.compareAtPriceToman ??
    baseVariant?.compareAtPriceToman ??
    null;
  const isAvailable = liveVariant?.inStock ?? baseVariant?.inStock ?? false;
  const stockCount = liveVariant?.stockCount ?? baseVariant?.stockCount ?? 0;

  const discountPercent =
    compareAtPrice && compareAtPrice > currentPrice
      ? Math.round(((compareAtPrice - currentPrice) / compareAtPrice) * 100)
      : 0;

  // Toggle sticky bar cleanly via IntersectionObserver (no scroll listener jank)
  useEffect(() => {
    const node = buyBoxRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        setShowStickyBar(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        );
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function commitToCart(redirectToCheckout: boolean) {
    if (!baseVariant || !isAvailable || addStatus !== 'idle') {
      return;
    }

    setAddStatus('adding');

    window.setTimeout(() => {
      addItem(
        {
          productId: product.id,
          variantId: baseVariant.id,
          slug: product.slug,
          nameEn: product.nameEn,
          nameFa: product.nameFa,
          variantLabelFa: `${baseVariant.labelFa} · ${baseVariant.sublabelFa}`,
          priceToman: currentPrice,
          image: product.images.primary,
        },
        quantity,
      );

      if (giftWrap) {
        setCartGiftWrap(true);
      }

      if (redirectToCheckout) {
        setAddStatus('idle');
        router.push('/checkout');
        return;
      }

      setAddStatus('added');
      toast(`${product.nameFa} به سبد اضافه شد`, {
        action: {
          label: 'مشاهده',
          onClick: () => router.push('/cart'),
        },
      });

      window.setTimeout(() => setAddStatus('idle'), 900);
    }, 350);
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.nameFa} (${product.nameEn}) — لطافه ایران`,
          url,
        });
        return;
      } catch {
        // User dismissed share sheet; fall back silently
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      toast('لینک محصول کپی شد');
    } catch {
      toast('کپی لینک ممکن نشد');
    }
  }

  return (
    <>
      <div ref={buyBoxRef} className="space-y-6">
        {/* Live Stock Status Pill */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {isAvailable ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-success">
              <span
                aria-hidden={true}
                className="size-2 rounded-full bg-success"
              />
              {stockCount <= 5
                ? `موجود در انبار · فقط ${formatNumberFa(stockCount)} عدد باقی‌مانده`
                : 'موجود در انبار'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-sale">
              <span
                aria-hidden={true}
                className="size-2 rounded-full bg-sale"
              />
              ناموجود
            </span>
          )}
        </div>

        {/* Variant Selector */}
        {product.variants.length > 0 ? (
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-semibold text-ink">
              انتخاب نوع
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {product.variants.map((variant) => {
                const live = inventoryMap.get(variant.id);
                const variantAvailable = live?.inStock ?? variant.inStock;
                const isSelected = variant.id === baseVariant?.id;

                return (
                  <button
                    key={variant.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedVariantId(variant.id);
                      setQuantity(1);
                    }}
                    className={cn(
                      'flex flex-col items-start gap-1 border p-3.5 text-start transition-colors',
                      isSelected
                        ? 'border-ink bg-ink text-cream'
                        : 'border-line bg-cream text-ink hover:border-ink',
                      !variantAvailable ? 'opacity-60' : '',
                    )}
                  >
                    <span className="text-sm font-semibold">
                      {variant.labelFa}
                    </span>
                    <span
                      className={cn(
                        'text-[11px]',
                        isSelected ? 'text-cream/75' : 'text-muted-foreground',
                      )}
                    >
                      {variant.sublabelFa}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        {/* Pricing Block */}
        <div className="space-y-1.5 border-y border-line py-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-semibold text-ink">
              {formatToman(currentPrice)}
            </span>

            {compareAtPrice ? (
              <span className="text-sm text-muted-foreground line-through">
                {formatToman(compareAtPrice)}
              </span>
            ) : null}

            {discountPercent > 0 ? (
              <span className="bg-sale px-2 py-0.5 text-[11px] font-medium text-cream">
                {toPersianDigits(discountPercent)}٪ تخفیف
              </span>
            ) : null}
          </div>

          {baseVariant && baseVariant.volumeMl > 0 ? (
            <p className="text-xs text-muted-foreground">
              {formatPricePerMl(currentPrice, baseVariant.volumeMl)}
            </p>
          ) : null}
        </div>

        {/* Quantity + Primary CTAs */}
        <div className="space-y-3">
          <div className="flex items-stretch gap-3">
            <QuantityStepper
              value={quantity}
              min={1}
              max={Math.max(1, Math.min(10, stockCount || 1))}
              disabled={!isAvailable}
              onValueChange={setQuantity}
            />

            <button
              type="button"
              disabled={!isAvailable || addStatus !== 'idle'}
              onClick={() => commitToCart(false)}
              className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 bg-ink px-6 text-sm font-medium text-cream transition-colors hover:bg-ink-2 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted-foreground"
            >
              {addStatus === 'adding' ? (
                <>
                  <Loader2 aria-hidden={true} className="size-4 animate-spin" />
                  <span>در حال افزودن</span>
                </>
              ) : addStatus === 'added' ? (
                <>
                  <Check aria-hidden={true} className="size-4 text-gold" />
                  <span>به سبد اضافه شد</span>
                </>
              ) : isAvailable ? (
                <span>افزودن به سبد</span>
              ) : (
                <span>ناموجود · خبرم کن</span>
              )}
            </button>
          </div>

          <button
            type="button"
            disabled={!isAvailable || addStatus !== 'idle'}
            onClick={() => commitToCart(true)}
            className="h-12 w-full cursor-pointer border border-ink bg-transparent px-6 text-sm font-medium text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40"
          >
            خرید سریع
          </button>
        </div>

        {/* Gift Wrap + Wishlist & Share Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 text-xs">
          <label className="flex cursor-pointer items-center gap-2.5 text-ink">
            <Checkbox
              checked={giftWrap}
              onCheckedChange={(checked) => setGiftWrap(checked === true)}
            />
            <span>بسته‌بندی هدیه (+{formatToman(giftWrapPriceToman)})</span>
          </label>

          <div className="flex items-center gap-4 text-ink-2">
            <button
              type="button"
              aria-pressed={wishlisted}
              onClick={() => {
                setWishlisted((prev) => !prev);
                toast(
                  wishlisted
                    ? `${product.nameFa} از علاقه‌مندی‌ها حذف شد`
                    : `${product.nameFa} به علاقه‌مندی‌ها اضافه شد`,
                );
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-gold-text"
            >
              <Heart
                aria-hidden={true}
                className={cn(
                  'size-4',
                  wishlisted ? 'fill-sale text-sale' : '',
                )}
              />
              <span>علاقه‌مندی</span>
            </button>

            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-gold-text"
            >
              <Share2 aria-hidden={true} className="size-4" />
              <span>اشتراک‌گذاری</span>
            </button>
          </div>
        </div>

        {/* Trust Bullets (Direction A) */}
        <ul className="grid grid-cols-1 gap-2.5 text-xs text-ink-2 sm:grid-cols-2">
          <li className="flex items-center gap-2">
            <span
              aria-hidden={true}
              className="inline-block size-1.5 shrink-0 rotate-45 bg-gold-text"
            />
            <span>ضمانت اصالت کالا</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden={true}
              className="inline-block size-1.5 shrink-0 rotate-45 bg-gold-text"
            />
            <span>تحویل تهران: فردا · شهرستان: ۲ تا ۴ روز</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden={true}
              className="inline-block size-1.5 shrink-0 rotate-45 bg-gold-text"
            />
            <span>۷ روز مهلت مرجوعی (پلمب)</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden={true}
              className="inline-block size-1.5 shrink-0 rotate-45 bg-gold-text"
            />
            <span>پرداخت امن زرین‌پال</span>
          </li>
        </ul>

        {/* QR Authenticity Highlight Box */}
        <div className="flex items-center justify-between gap-4 border border-line bg-sand/50 p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center border border-ink bg-cream text-ink">
              <QrCode aria-hidden={true} className="size-6 stroke-[1.5]" />
            </div>

            <div className="space-y-1 text-xs">
              <p className="font-medium text-ink">
                روی هر بطری کد یکتا و QR هست.
              </p>
              <button
                type="button"
                onClick={() => setQrGuideOpen(true)}
                className="cursor-pointer font-medium text-gold-text underline underline-offset-4 hover:text-ink"
              >
                راهنمای استعلام اصالت
              </button>
            </div>
          </div>

          <Link
            href="/authenticity"
            className="hidden shrink-0 border border-line bg-cream px-3 py-2 text-[11px] font-medium text-ink transition-colors hover:border-ink sm:inline-block"
          >
            استعلام آنلاین
          </Link>
        </div>
      </div>

      {/* QR Authenticity Guide Modal */}
      <Dialog open={qrGuideOpen} onOpenChange={setQrGuideOpen}>
        <DialogContent className="max-w-md border border-line bg-cream p-6 shadow-[var(--shadow-floating)]">
          <DialogHeader className="space-y-2 text-start">
            <div className="flex items-center gap-2 text-gold-text">
              <ShieldCheck aria-hidden={true} className="size-5" />
              <span className="text-xs font-medium">ضمانت اصالت لطافه</span>
            </div>
            <DialogTitle className="text-lg font-semibold text-ink">
              راهنمای استعلام اصالت پیش از باز کردن پلمب
            </DialogTitle>
            <DialogDescription className="text-xs leading-7 text-ink-2">
              روی سلفون هر جعبه برچسب هولوگرام رسمی لطافه ایران کنار بارکد درج
              شده است. لایه نقره‌ای را بخراشید و کد یکتای زیر آن را اسکن یا در
              صفحه استعلام وارد کنید.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setQrGuideOpen(false)}
              className="border border-line px-4 py-2 text-xs text-ink hover:border-ink"
            >
              متوجه شدم
            </button>
            <Link
              href="/authenticity"
              onClick={() => setQrGuideOpen(false)}
              className="bg-ink px-5 py-2 text-xs font-medium text-cream hover:bg-ink-2"
            >
              رفتن به صفحه استعلام
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sticky Bar on Scroll (Desktop top below header · Mobile bottom above MobileBottomNav) */}
      <div
        aria-hidden={!showStickyBar}
        className={cn(
          'fixed inset-x-0 z-30 border-line bg-cream/95 shadow-[var(--shadow-floating)] backdrop-blur-xs transition-all duration-200',
          'bottom-[57px] border-t lg:top-20 lg:bottom-auto lg:border-t-0 lg:border-b',
          showStickyBar
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0 lg:-translate-y-2',
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-16">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span
                dir="ltr"
                className="truncate font-display text-lg font-medium text-ink"
              >
                {product.nameEn}
              </span>
              {baseVariant ? (
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  · {baseVariant.labelFa}
                </span>
              ) : null}
            </div>
            <p className="text-xs font-semibold text-ink lg:hidden">
              {formatToman(currentPrice)}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden text-base font-semibold text-ink lg:inline">
              {formatToman(currentPrice)}
            </span>

            <button
              type="button"
              disabled={!isAvailable || addStatus !== 'idle'}
              onClick={() => commitToCart(false)}
              className="inline-flex h-10 cursor-pointer items-center justify-center bg-ink px-6 text-xs font-medium text-cream transition-colors hover:bg-ink-2 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted-foreground"
            >
              {isAvailable ? 'افزودن به سبد' : 'ناموجود'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
