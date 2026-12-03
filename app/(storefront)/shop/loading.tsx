import { CatalogResultsSkeleton } from '@/features/catalog/components/catalog-results';

export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-16 lg:py-12">
      <div className="mb-8 space-y-4">
        <div className="h-4 w-28 animate-pulse bg-sand" />
        <div className="h-10 w-44 animate-pulse bg-sand" />
        <div className="h-12 w-full animate-pulse bg-sand" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[270px_1fr]">
        <div className="hidden h-[560px] animate-pulse bg-sand lg:block" />
        <CatalogResultsSkeleton />
      </div>
    </div>
  );
}
