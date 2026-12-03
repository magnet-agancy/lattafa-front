import type { Metadata } from 'next';
import Link from 'next/link';
import type { SearchParams } from 'nuqs/server';
import { Suspense } from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { CatalogDesktopSidebar } from '@/features/catalog/components/catalog-filters';
import {
  CatalogResults,
  CatalogResultsSkeleton,
} from '@/features/catalog/components/catalog-results';
import { getCatalogFacets } from '@/features/catalog/data/queries';
import {
  catalogSearchParamsCache,
  getCatalogSeoPolicy,
} from '@/features/catalog/search-params';

interface ShopPageProps {
  searchParams: Promise<SearchParams>;
}

export async function generateMetadata({
  searchParams,
}: ShopPageProps): Promise<Metadata> {
  const filters = await catalogSearchParamsCache.parse(searchParams);
  const seo = getCatalogSeoPolicy(filters);
  const pageSuffix =
    !seo.hasActiveFilters && filters.page > 1 ? ` — صفحه ${filters.page}` : '';

  return {
    title: `فروشگاه عطرهای لطافه${pageSuffix}`,
    description:
      'جستجو و فیلتر عطرهای اصل لطافه بر اساس ۱۴ خانواده بویایی، نت‌های عطر، فصل، جنسیت، کالکشن و ماندگاری.',
    alternates: {
      canonical: seo.canonical,
    },
    robots: {
      index: seo.shouldIndex,
      follow: true,
    },
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const facets = await getCatalogFacets();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'خانه',
        item: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir'}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'فروشگاه',
        item: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir'}/shop`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-16 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <header className="mb-8 space-y-4">
        <Breadcrumb>
          <BreadcrumbList className="text-xs text-muted-foreground">
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>خانه</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-ink">فروشگاه</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-2xl font-semibold text-ink lg:text-[40px]">
          فروشگاه
        </h1>
      </header>

      <div className="grid gap-10 lg:grid-cols-[270px_1fr]">
        <Suspense
          fallback={
            <div className="hidden h-[560px] animate-pulse bg-sand lg:block" />
          }
        >
          <CatalogDesktopSidebar facets={facets} />
        </Suspense>

        <Suspense fallback={<CatalogResultsSkeleton />}>
          <CatalogResults searchParams={searchParams} facets={facets} />
        </Suspense>
      </div>
    </div>
  );
}
