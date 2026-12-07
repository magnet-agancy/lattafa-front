import { ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Suspense } from 'react';

import { LattafaLogo } from '@/components/layout/lattafa-logo';
import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav';
import { GlobalSearchModal } from '@/features/search/components/global-search-modal';
import { getTrendingSearchQueries } from '@/lib/mock-api';

interface CheckoutLayoutProps {
  children: ReactNode;
}

export default async function CheckoutLayout({
  children,
}: CheckoutLayoutProps) {
  const trendingQueries = await getTrendingSearchQueries();

  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur-xs">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:h-20 lg:px-16">
          <div className="flex items-center justify-start">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2 transition-colors hover:text-ink"
            >
              <ArrowRight aria-hidden={true} className="size-4" />
              <span className="hidden sm:inline">بازگشت به فروشگاه</span>
            </Link>
          </div>

          <LattafaLogo compact={true} />

          <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck aria-hidden={true} className="size-4 text-gold-text" />
            <span className="hidden sm:inline">پرداخت امن</span>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-line bg-sand/40 pt-5 pb-20 text-center text-xs text-muted-foreground lg:pb-5">
        نمایندگی رسمی لطافه در ایران · پرداخت امن زرین‌پال · ضمانت اصالت کالا
      </footer>

      <GlobalSearchModal trendingQueries={trendingQueries} />

      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}