import type { Metadata } from 'next';

import { CartPageClient } from '@/features/cart/components/cart-page-client';
import { getAllProducts, getStoreConfig } from '@/lib/mock-api';

export const metadata: Metadata = {
  title: 'سبد خرید',
  robots: { index: false, follow: false },
};

export default async function CartPage() {
  const [storeConfig, products] = await Promise.all([
    getStoreConfig(),
    getAllProducts(),
  ]);

  const recommendedProducts = products
    .filter((product) => product.isBestseller)
    .slice(0, 4);

  return (
    <CartPageClient
      freeShippingThresholdToman={storeConfig.freeShippingThresholdToman}
      giftWrapPriceToman={storeConfig.giftWrapPriceToman}
      recommendedProducts={recommendedProducts}
    />
  );
}
