'use client';

import { useState } from 'react';

import type { OrderTimelineStep } from '@/components/shared/order-timeline';
import { OrderTimeline } from '@/components/shared/order-timeline';
import { Input } from '@/components/ui/input';
import { normalizeIranMobile } from '@/features/auth/schemas';

const SAMPLE_STEPS: OrderTimelineStep[] = [
  {
    id: 'placed',
    titleFa: 'ثبت سفارش',
    subtitleFa: '۱۲ آبان · ۱۰:۲۴',
    status: 'completed',
  },
  {
    id: 'paid',
    titleFa: 'پرداخت موفق · زرین‌پال',
    subtitleFa: '۱۲ آبان · ۱۰:۲۶',
    status: 'completed',
  },
  {
    id: 'packed',
    titleFa: 'آماده‌سازی و بسته‌بندی',
    subtitleFa: '۱۲ آبان · ۱۶:۴۰',
    status: 'completed',
  },
  {
    id: 'shipped',
    titleFa: 'تحویل به تیپاکس',
    subtitleFa: '۱۳ آبان · کد رهگیری ۷۲۸۴۱۹۰۳۵۵',
    status: 'completed',
  },
  {
    id: 'transit',
    titleFa: 'در مسیر شیراز',
    subtitleFa: 'تخمین تحویل: ۱۵ آبان',
    status: 'current',
  },
  {
    id: 'delivered',
    titleFa: 'تحویل به گیرنده',
    subtitleFa: 'در انتظار تحویل',
    status: 'upcoming',
  },
];

interface GuestOrderTrackerProps {
  initialOrderId?: string;
}

export function GuestOrderTracker({
  initialOrderId = 'LT-4720',
}: GuestOrderTrackerProps) {
  const [orderId, setOrderId] = useState(initialOrderId);
  const [mobile, setMobile] = useState('09123456789');
  const [error, setError] = useState<string | null>(null);
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(
    initialOrderId || null,
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanOrder = orderId.trim().toUpperCase();
    const cleanMobile = normalizeIranMobile(mobile);

    if (!cleanOrder.startsWith('LT-')) {
      setError('شماره سفارش باید با LT- شروع شود (مثلاً LT-4720)');
      return;
    }

    if (!/^09\d{9}$/.test(cleanMobile)) {
      setError('شماره موبایل ثبت‌شده باید ۱۱ رقم باشد');
      return;
    }

    setError(null);
    setTrackedOrderId(cleanOrder);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="space-y-6 border border-line bg-white p-6 sm:p-10">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            خدمات مشتریان
          </p>
          <h1 className="text-2xl font-semibold text-ink sm:text-[32px]">
            پیگیری سفارش
          </h1>
          <p className="text-sm leading-7 text-ink-2">
            بدون نیاز به ورود، شماره سفارش و شماره موبایل ثبت‌شده را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="track-order-id"
                className="text-xs font-medium text-ink"
              >
                شماره سفارش
              </label>
              <Input
                id="track-order-id"
                dir="ltr"
                value={orderId}
                onChange={(event) => setOrderId(event.target.value)}
                placeholder="LT-4720"
                required={true}
                className="h-12 bg-cream text-start font-mono text-sm uppercase"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="track-mobile"
                className="text-xs font-medium text-ink"
              >
                شماره موبایل
              </label>
              <Input
                id="track-mobile"
                dir="ltr"
                inputMode="tel"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                placeholder="09123456789"
                required={true}
                className="h-12 bg-cream text-start text-sm"
              />
            </div>
          </div>

          {error ? <p className="text-xs text-sale">{error}</p> : null}

          <button
            type="submit"
            className="h-12 w-full cursor-pointer bg-ink text-sm font-medium text-cream transition-colors hover:bg-ink-2"
          >
            پیگیری
          </button>
        </form>
      </div>

      {trackedOrderId ? (
        <OrderTimeline
          orderId={trackedOrderId}
          statusLabelFa="ارسال شده"
          summaryFa="در مسیر شیراز · تخمین تحویل تا ۱۵ آبان"
          trackingCode="7284190355"
          steps={SAMPLE_STEPS}
        />
      ) : null}
    </div>
  );
}
