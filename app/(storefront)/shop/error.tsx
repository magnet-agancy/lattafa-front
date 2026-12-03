'use client';

import { AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface ShopErrorProps {
  reset: () => void;
}

export default function ShopError({ reset }: ShopErrorProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="space-y-4 border border-line bg-cream p-8">
        <AlertCircle aria-hidden={true} className="mx-auto size-8 text-sale" />
        <h1 className="text-xl font-semibold text-ink">نتایج بارگذاری نشد</h1>
        <p className="text-sm leading-7 text-muted-foreground">
          اتصال اینترنت را بررسی کنید. فیلترهای انتخابی شما در آدرس صفحه حفظ
          شده‌اند.
        </p>

        <div className="flex flex-col gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="w-full bg-ink py-3 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
          >
            تلاش دوباره
          </button>
          <Link
            href="/contact"
            className="text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
          >
            تماس با پشتیبانی
          </Link>
        </div>
      </div>
    </div>
  );
}
