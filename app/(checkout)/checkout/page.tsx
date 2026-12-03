import type { Metadata } from 'next';

import { CheckoutWizard } from '@/features/checkout/components/checkout-wizard';
import { getStoreConfig } from '@/lib/mock-api';

export const metadata: Metadata = {
  title: 'تسویه حساب',
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const storeConfig = await getStoreConfig();

  return (
    <CheckoutWizard
      freeShippingThresholdToman={storeConfig.freeShippingThresholdToman}
      giftWrapPriceToman={storeConfig.giftWrapPriceToman}
    />
  );
}
