'use client';

import { ArrowRight, FileText, RotateCcw, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { OrderTimeline } from '@/components/shared/order-timeline';
import { MOCK_ACCOUNT_ORDERS } from '@/features/account/data/mock-account';
import { formatNumberFa, formatToman, toPersianDigits } from '@/lib/format';
import { useCartStore } from '@/stores/cart-store';

interface OrderDetailClientProps {
  orderId: string;
}

export function OrderDetailClient({ orderId }: OrderDetailClientProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const decodedId = decodeURIComponent(orderId);
  const order =
    MOCK_ACCOUNT_ORDERS.find(
      (item) => item.id.toLowerCase() === decodedId.toLowerCase(),
    ) ?? MOCK_ACCOUNT_ORDERS[0];

  if (!order) {
    return null;
  }

  function handleReorder() {
    if (!order) {
      return;
    }

    for (const item of order.items) {
      addItem(
        {
          productId: item.productId,
          variantId: item.variantId,
          slug: item.slug,
          nameEn: item.nameEn,
          nameFa: item.nameFa,
          variantLabelFa: item.variantLabelFa,
          priceToman: item.priceToman,
          image: item.image,
        },
        item.quantity,
      );
    }

    toast('اقلام سفارش به سبد خرید اضافه شد');
    router.push('/cart');
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-ink"
        >
          <ArrowRight aria-hidden={true} className="size-4" />
          <span>بازگشت به سفارش‌ها</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              toast(`فاکتور سفارش ${toPersianDigits(order.id)} آماده چاپ است`)
            }
            className="inline-flex cursor-pointer items-center gap-1.5 border border-line bg-white px-4 py-2 text-xs font-medium text-ink hover:border-ink"
          >
            <FileText aria-hidden={true} className="size-3.5" />
            <span>فاکتور</span>
          </button>

          {order.status === 'delivered' ? (
            <button
              type="button"
              onClick={() =>
                toast(
                  'درخواست مرجوعی ثبت شد؛ کارشناسان ما با شما تماس می‌گیرند',
                )
              }
              className="inline-flex cursor-pointer items-center gap-1.5 border border-line bg-white px-4 py-2 text-xs font-medium text-ink hover:border-ink"
            >
              <RotateCcw aria-hidden={true} className="size-3.5" />
              <span>درخواست مرجوعی</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleReorder}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-ink px-5 py-2 text-xs font-medium text-cream hover:bg-ink-2"
          >
            <ShoppingBag aria-hidden={true} className="size-3.5" />
            <span>خرید دوباره</span>
          </button>
        </div>
      </div>

      <OrderTimeline
        orderId={order.id}
        statusLabelFa={order.statusLabelFa}
        summaryFa={order.shippingSummaryFa}
        trackingCode={order.trackingCode}
        steps={order.timeline}
      />

      <div className="space-y-5 border border-line bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <h2 className="text-sm font-semibold text-ink">اقلام سفارش</h2>
          <p className="text-xs text-muted-foreground">
            نشانی: {order.addressSummaryFa}
          </p>
        </div>

        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li
              key={item.variantId}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3.5">
                <Link
                  href={`/perfumes/${item.slug}`}
                  className="relative size-16 shrink-0 overflow-hidden border border-line bg-sand"
                >
                  <AtelierImage
                    src={item.image}
                    alt={item.nameFa}
                    placeholderLabel={item.nameEn.slice(0, 1)}
                    sizes="64px"
                  />
                </Link>
                <div>
                  <Link
                    href={`/perfumes/${item.slug}`}
                    dir="ltr"
                    className="block text-start font-display text-lg font-medium text-ink hover:text-gold-text"
                  >
                    {item.nameEn}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {item.nameFa} · {item.variantLabelFa} ·{' '}
                    {formatNumberFa(item.quantity)} عدد
                  </p>
                </div>
              </div>

              <span className="text-sm font-semibold text-ink">
                {formatToman(item.priceToman * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <span className="text-sm font-semibold text-ink">
            مبلغ کل پرداخت‌شده
          </span>
          <span className="text-lg font-semibold text-ink">
            {formatToman(order.totalToman)}
          </span>
        </div>
      </div>
    </div>
  );
}
