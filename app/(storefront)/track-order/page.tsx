import type { Metadata } from 'next';
import { Suspense } from 'react';

import { GuestOrderTracker } from '@/features/brand/components/guest-order-tracker';

export const metadata: Metadata = {
  title: 'پیگیری سفارش',
  description:
    'پیگیری وضعیت ارسال و دریافت کد رهگیری تیپاکس و پست سفارش‌های لطافه ایران بدون نیاز به ورود.',
  alternates: { canonical: '/track-order' },
};

interface TrackOrderPageProps {
  searchParams: Promise<{ order?: string }>;
}

async function TrackOrderContent({ searchParams }: TrackOrderPageProps) {
  const { order } = await searchParams;
  return <GuestOrderTracker initialOrderId={order ?? 'LT-4720'} />;
}

export default function TrackOrderPage({ searchParams }: TrackOrderPageProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
      <Suspense
        fallback={
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="h-64 animate-pulse bg-sand" />
          </div>
        }
      >
        <TrackOrderContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
