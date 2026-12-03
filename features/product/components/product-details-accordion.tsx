'use client';

import { AtelierImage } from '@/components/shared/atelier-image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { formatNumberFa } from '@/lib/format';
import type { PerfumeProduct, ProductDetailSection } from '@/types/domain';

interface ProductDetailsAccordionProps {
  product: PerfumeProduct;
}

function buildFallbackSections(
  product: PerfumeProduct,
): ProductDetailSection[] {
  return [
    {
      key: 'description',
      titleFa: 'توضیحات کامل',
      visible: true,
      contentFa: `${product.nameFa} (${product.nameEn}) از ${product.collectionNameFa} — ${product.subtitleFa}.`,
    },
    {
      key: 'specs',
      titleFa: 'مشخصات (حجم، غلظت، کد IRC)',
      visible: true,
      contentFa: `حجم: ${formatNumberFa(product.volumeMl)} میل | غلظت: ادو پرفیوم | واردات مستقیم از لطافه امارات با مجوز رسمی.`,
    },
    {
      key: 'shipping',
      titleFa: 'ارسال و مرجوعی',
      visible: true,
      contentFa:
        'تحویل تهران همان روز یا فردا، شهرستان ۲ تا ۴ روز کاری. ۷ روز مهلت مرجوعی در صورت باز نشدن پلمب.',
    },
    {
      key: 'authenticity',
      titleFa: 'راهنمای استعلام اصالت',
      visible: true,
      contentFa:
        'کد زیر لایه نقره‌ای برچسب هولوگرام کنار بارکد جعبه را پیش از باز کردن سلفون در صفحه «استعلام اصالت» بررسی کنید.',
    },
  ];
}

export function ProductDetailsAccordion({
  product,
}: ProductDetailsAccordionProps) {
  const sourceSections =
    product.detailSections.length > 0
      ? product.detailSections
      : buildFallbackSections(product);

  const visibleSections = sourceSections.filter((section) => section.visible);
  const firstKey = visibleSections[0]?.key;

  return (
    <section
      aria-label="داستان رایحه و مشخصات"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Fragrance Story Editorial */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              داستان رایحه
            </p>
            <h2 className="text-2xl font-semibold text-ink lg:text-[28px]">
              {product.story.titleFa}
            </h2>
          </div>

          <p className="text-sm leading-8 text-ink-2">{product.story.bodyFa}</p>

          <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-sand">
            <AtelierImage
              src={product.images.hover}
              alt={`حال‌وهوای ${product.nameFa}`}
              placeholderLabel={`lifestyle · ${product.nameEn}`}
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        {/* Modular Details Accordion */}
        <div className="lg:col-span-7">
          <Accordion
            defaultValue={firstKey ? [firstKey] : []}
            className="divide-y divide-line border-y border-line"
          >
            {visibleSections.map((section) => (
              <AccordionItem
                key={section.key}
                value={section.key}
                className="border-none"
              >
                <AccordionTrigger className="py-5 text-sm font-semibold text-ink hover:text-gold-text hover:no-underline">
                  {section.titleFa}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-8 text-ink-2">
                  {section.contentFa}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
