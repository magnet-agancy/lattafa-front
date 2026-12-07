import { Star } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  LiveBuyBox,
  LiveBuyBoxSkeleton,
} from '@/features/product/components/live-buy-box';
import { OlfactoryProfile } from '@/features/product/components/olfactory-profile';
import { ProductDetailsAccordion } from '@/features/product/components/product-details-accordion';
import { ProductGallery } from '@/features/product/components/product-gallery';
import { ReviewsSection } from '@/features/product/components/reviews-section';
import { SimilarPerfumes } from '@/features/product/components/similar-perfumes';
import { GENDER_LABELS, SITE_URL } from '@/lib/constants';
import { formatNumberFa, toPersianDigits } from '@/lib/format';
import {
  getAllProductSlugs,
  getCollectionSiblings,
  getProductBySlug,
} from '@/lib/mock-api';

interface PerfumeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PerfumeDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'عطر پیدا نشد' };
  }

  return {
    title: `${product.nameFa} (${product.nameEn}) ${formatNumberFa(product.volumeMl)} میل`,
    description: `${product.subtitleFa} — خرید آنلاین اصل ${product.nameFa} با کد استعلام اصالت QR از نمایندگی رسمی لطافه ایران.`,
    alternates: {
      canonical: `/perfumes/${product.slug}`,
    },
    openGraph: {
      title: `${product.nameFa} — ${product.nameEn} | لطافه ایران`,
      description: product.subtitleFa,
      images: [{ url: product.images.primary, width: 1200, height: 1500 }],
    },
  };
}

async function PerfumeDetailContent({ params }: PerfumeDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const collectionSiblings = await getCollectionSiblings(
    product.collectionSlug,
    product.slug,
  );

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Lattafa ${product.nameEn} — ${product.nameFa}`,
    image: product.images.gallery.map((img) => `${SITE_URL}${img}`),
    description: product.subtitleFa,
    brand: {
      '@type': 'Brand',
      name: 'Lattafa',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.average,
      reviewCount: product.rating.count,
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/perfumes/${product.slug}`,
      priceCurrency: 'IRR',
      price: product.priceToman * 10,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'خانه', item: `${SITE_URL}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: GENDER_LABELS[product.gender],
        item: `${SITE_URL}/shop?gender=${product.gender}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.collectionNameFa,
        item: `${SITE_URL}/shop?collection=${product.collectionSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.nameFa,
        item: `${SITE_URL}/perfumes/${product.slug}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Top Breadcrumb + Gallery & Buy Box */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-6 lg:px-16 lg:pt-8 lg:pb-20">
        <Breadcrumb className="mb-6">
          <BreadcrumbList className="text-xs text-muted-foreground">
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>خانه</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                render={<Link href={`/shop?gender=${product.gender}`} />}
              >
                {GENDER_LABELS[product.gender]}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                render={
                  <Link href={`/shop?collection=${product.collectionSlug}`} />
                }
              >
                {product.collectionNameFa}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-ink">
                {product.nameFa}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ProductGallery
              nameEn={product.nameEn}
              nameFa={product.nameFa}
              images={product.images.gallery}
              videoUrl={product.images.videoUrl}
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <header className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.08em] text-gold-text">
                {product.collectionNameFa} · ادو پرفیوم
              </p>

              <h1
                dir="ltr"
                className="font-display text-start text-5xl leading-[1.05] font-normal text-ink sm:text-6xl"
              >
                {product.nameEn}
              </h1>

              <p className="text-base font-medium text-ink">
                {product.nameFa}
              </p>

              <p className="text-sm leading-7 text-ink-2">
                {product.subtitleFa}
              </p>

              <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      aria-hidden={true}
                      className="size-3.5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <span className="font-semibold text-ink">
                  {toPersianDigits(product.rating.average.toFixed(1))}
                </span>
                <a
                  href="#reviews"
                  className="underline underline-offset-4 hover:text-ink"
                >
                  ({formatNumberFa(product.rating.count)} نظر)
                </a>
              </div>
            </header>

            <Suspense fallback={<LiveBuyBoxSkeleton />}>
              <LiveBuyBox product={product} />
            </Suspense>
          </div>
        </div>
      </section>

      <OlfactoryProfile product={product} />
      <ProductDetailsAccordion product={product} />
      <SimilarPerfumes
        product={product}
        collectionSiblings={collectionSiblings}
      />
      <ReviewsSection
        productNameFa={product.nameFa}
        averageRating={product.rating.average}
        totalReviews={product.rating.count}
        initialReviews={product.reviews}
      />
    </article>
  );
}

function PerfumeDetailSkeleton() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-6 lg:px-16 lg:pt-8 lg:pb-20">
      <div className="mb-6 h-4 w-56 animate-pulse bg-sand" />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-4 lg:col-span-6">
          <div className="aspect-[4/5] w-full animate-pulse bg-sand" />
          <div className="grid grid-cols-5 gap-2.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square animate-pulse bg-sand"
              />
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3">
            <div className="h-3.5 w-32 animate-pulse bg-sand" />
            <div className="h-12 w-64 animate-pulse bg-sand" />
            <div className="h-5 w-40 animate-pulse bg-sand" />
            <div className="h-4 w-3/4 animate-pulse bg-sand" />
          </div>
          <LiveBuyBoxSkeleton />
        </div>
      </div>
    </section>
  );
}

export default function PerfumeDetailPage({ params }: PerfumeDetailPageProps) {
  return (
    <Suspense fallback={<PerfumeDetailSkeleton />}>
      <PerfumeDetailContent params={params} />
    </Suspense>
  );
}