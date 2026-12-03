'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';

import { ProductCard } from '@/components/shared/product-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { PerfumeProduct } from '@/types/domain';

interface ProductTabsSectionProps {
  bestsellers: PerfumeProduct[];
  newArrivals: PerfumeProduct[];
}

const TAB_TRIGGER_CLASS = [
  'relative cursor-pointer rounded-none border-x-0 border-t-0 border-b-2 border-b-transparent',
  'bg-transparent px-0 pt-0 pb-3 text-xl font-semibold text-muted-foreground shadow-none ring-0 outline-none',
  'transition-colors hover:text-ink focus-visible:text-gold-text focus-visible:ring-0 focus-visible:outline-none',
  'data-[active]:border-x-0 data-[active]:border-t-0 data-[active]:border-b-ink data-[active]:bg-transparent data-[active]:text-ink data-[active]:shadow-none',
  'data-[state=active]:border-x-0 data-[state=active]:border-t-0 data-[state=active]:border-b-ink data-[state=active]:bg-transparent data-[state=active]:text-ink data-[state=active]:shadow-none',
  'lg:text-[28px]',
].join(' ');

export function ProductTabsSection({
  bestsellers,
  newArrivals,
}: ProductTabsSectionProps) {
  const [activeTab, setActiveTab] = useState<'bestsellers' | 'new'>(
    'bestsellers',
  );
  const bestsellersTrackRef = useRef<HTMLDivElement>(null);
  const newArrivalsTrackRef = useRef<HTMLDivElement>(null);

  function scrollActiveTrack(direction: 'next' | 'prev') {
    const track =
      activeTab === 'bestsellers'
        ? bestsellersTrackRef.current
        : newArrivalsTrackRef.current;

    if (!track) {
      return;
    }

    const step = Math.max(280, track.clientWidth * 0.75);
    const delta = direction === 'next' ? -step : step;
    track.scrollBy({ left: delta, behavior: 'smooth' });
  }

  return (
    <section
      aria-label="پرفروش‌ترین‌ها و تازه‌های فروشگاه"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-24"
    >
      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          if (value === 'bestsellers' || value === 'new') {
            setActiveTab(value);
          }
        }}
        className="space-y-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line">
          <TabsList className="h-auto gap-8 rounded-none border-0 bg-transparent p-0 shadow-none">
            <TabsTrigger value="bestsellers" className={TAB_TRIGGER_CLASS}>
              پرفروش‌ها
            </TabsTrigger>
            <TabsTrigger value="new" className={TAB_TRIGGER_CLASS}>
              تازه‌ها
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-4 pb-3">
            <Link
              href={
                activeTab === 'bestsellers'
                  ? '/shop?sort=best'
                  : '/shop?sort=newest'
              }
              className="text-xs font-medium text-gold-text underline underline-offset-4 transition-colors hover:text-ink sm:text-sm"
            >
              مشاهده همه
            </Link>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                aria-label="محصول قبلی"
                onClick={() => scrollActiveTrack('prev')}
                className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
              >
                <ChevronRight aria-hidden={true} className="size-4" />
              </button>
              <button
                type="button"
                aria-label="محصول بعدی"
                onClick={() => scrollActiveTrack('next')}
                className="inline-flex size-10 items-center justify-center border border-line bg-cream text-ink transition-colors hover:border-ink"
              >
                <ChevronLeft aria-hidden={true} className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <TabsContent value="bestsellers" className="mt-0 outline-none">
          <div
            ref={bestsellersTrackRef}
            className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pb-2 lg:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {bestsellers.map((product) => (
              <div
                key={product.id}
                className="w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-[30vw] lg:w-[calc((100%-72px)/4)]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="new" className="mt-0 outline-none">
          <div
            ref={newArrivalsTrackRef}
            className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pb-2 lg:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {newArrivals.map((product) => (
              <div
                key={product.id}
                className="w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-[30vw] lg:w-[calc((100%-72px)/4)]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
