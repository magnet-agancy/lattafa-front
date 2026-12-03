// app/(storefront)/layout.tsx
import type { ReactNode } from 'react';
import { Suspense } from 'react';

import { AnnouncementTicker } from '@/components/layout/announcement-ticker';
import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { getStoreConfig } from '@/lib/mock-api';

interface StorefrontLayoutProps {
  children: ReactNode;
}

export default async function StorefrontLayout({
  children,
}: StorefrontLayoutProps) {
  const storeConfig = await getStoreConfig();

  return (
    <div className="flex min-h-dvh flex-col">
      <AnnouncementTicker messages={storeConfig.announcements} />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}
