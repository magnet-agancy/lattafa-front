import { ProductBuyBox } from '@/features/product/components/product-buy-box';
import { getLiveProductInventory, getStoreConfig } from '@/lib/mock-api';
import type { PerfumeProduct } from '@/types/domain';

interface LiveBuyBoxProps {
  product: PerfumeProduct;
}

export async function LiveBuyBox({ product }: LiveBuyBoxProps) {
  const [liveInventory, storeConfig] = await Promise.all([
    getLiveProductInventory(product.slug),
    getStoreConfig(),
  ]);

  return (
    <ProductBuyBox
      product={product}
      liveInventory={liveInventory}
      giftWrapPriceToman={storeConfig.giftWrapPriceToman}
    />
  );
}

export function LiveBuyBoxSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-4 w-32 animate-pulse bg-sand" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-16 animate-pulse bg-sand" />
        <div className="h-16 animate-pulse bg-sand" />
      </div>
      <div className="h-14 animate-pulse border-y border-line bg-sand/60" />
      <div className="flex gap-3">
        <div className="h-12 w-32 animate-pulse bg-sand" />
        <div className="h-12 flex-1 animate-pulse bg-sand" />
      </div>
      <div className="h-12 w-full animate-pulse bg-sand" />
      <div className="h-20 w-full animate-pulse bg-sand/70" />
    </div>
  );
}
