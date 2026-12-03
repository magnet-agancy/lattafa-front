// app/(storefront)/account/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Suspense } from 'react';

import { AccountSidebar } from '@/features/account/components/account-sidebar';

export const metadata: Metadata = {
  title: {
    default: 'حساب کاربری',
    template: '%s | حساب کاربری لطافه ایران',
  },
  robots: { index: false, follow: false },
};

interface AccountLayoutProps {
  children: ReactNode;
}

function AccountSidebarSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-20 animate-pulse bg-sand" />
      <div className="hidden h-72 animate-pulse bg-sand lg:block" />
    </div>
  );
}

export default function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-16 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-[230px_1fr] lg:gap-16">
        <Suspense fallback={<AccountSidebarSkeleton />}>
          <AccountSidebar />
        </Suspense>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}