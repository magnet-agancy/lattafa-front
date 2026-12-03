// app/(storefront)/gift-sets/page.tsx
import type { Metadata } from 'next';

import { GiftSetsClient } from '@/features/brand/components/gift-sets-client';

export const metadata: Metadata = {
  title: 'ست‌های هدیه لطافه',
  description:
    'ست‌های هدیه رسمی عطر لطافه در جعبه اختصاصی همراه با کارت یادداشت دست‌نویس.',
  alternates: { canonical: '/gift-sets' },
};

export default function GiftSetsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-14">
      <GiftSetsClient />
    </div>
  );
}
