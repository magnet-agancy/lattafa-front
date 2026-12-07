import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'نتیجه پرداخت',
  robots: { index: false, follow: false },
};

interface ResultPageProps {
  searchParams: Promise<{
    status?: string;
    order?: string;
    ref?: string;
  }>;
}

async function PaymentResultContent({ searchParams }: ResultPageProps) {
  const params = await searchParams;
  const isSuccess = params.status === 'success';
  const orderId = params.order ?? 'LT-4817';
  const gatewayRef = params.ref ?? 'ZP-81920374';

  if (isSuccess) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="space-y-6 border border-line bg-white p-8 shadow-[var(--shadow-floating)]">
          <CheckCircle2
            aria-hidden={true}
            className="mx-auto size-10 text-success"
          />

          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-ink">
              سفارش شما با موفقیت ثبت شد
            </h1>
            <p className="text-sm leading-7 text-ink-2">
              جزئیات سفارش و کد رهگیری مرسوله پس از تحویل به تیپاکس یا پست برای
              شما پیامک می‌شود.
            </p>
          </div>

          <div className="border border-line bg-sand/50 p-4 text-xs">
            <span className="text-muted-foreground">شماره سفارش: </span>
            <strong dir="ltr" className="font-mono text-sm text-ink">
              {orderId}
            </strong>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href={`/track-order?order=${encodeURIComponent(orderId)}`}
              className="w-full bg-ink py-3 text-sm font-medium text-cream hover:bg-ink-2"
            >
              پیگیری سفارش
            </Link>
            {/* <Link
              href="/shop"
              className="w-full border border-ink py-3 text-sm font-medium text-ink hover:bg-sand"
            >
              ادامه خرید
            </Link> */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="space-y-6 border border-line bg-white p-8 shadow-[var(--shadow-floating)]">
        <AlertCircle aria-hidden={true} className="mx-auto size-10 text-sale" />

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink">پرداخت ناموفق بود</h1>
          <p className="text-sm leading-7 text-ink-2">
            اگر مبلغی از حساب شما کسر شده، حداکثر تا ۷۲ ساعت به حسابتان
            بازمی‌گردد. سبد خرید شما حفظ شده است.
          </p>
        </div>

        <div className="flex items-center justify-between border border-line bg-sand/50 px-4 py-3 text-xs">
          <span className="text-muted-foreground">کد پیگیری درگاه</span>
          <strong dir="ltr" className="font-mono text-sm text-ink">
            {gatewayRef}
          </strong>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/checkout"
            className="w-full bg-ink py-3 text-sm font-medium text-cream hover:bg-ink-2"
          >
            تلاش دوباره
          </Link>
          <Link
            href="/contact"
            className="w-full border border-ink py-3 text-sm font-medium text-ink hover:bg-sand"
          >
            تماس با پشتیبانی
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutResultPage({ searchParams }: ResultPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-16">
          <div className="h-72 animate-pulse bg-sand" />
        </div>
      }
    >
      <PaymentResultContent searchParams={searchParams} />
    </Suspense>
  );
}
