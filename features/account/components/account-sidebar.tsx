'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { MOCK_USER_PROFILE } from '@/features/account/data/mock-account';
import { formatNumberFa } from '@/lib/format';
import { cn } from '@/lib/utils';

const ACCOUNT_NAV_ITEMS = [
  { href: '/account', labelFa: 'پیشخوان', exact: true },
  { href: '/account/orders', labelFa: 'سفارش‌ها', exact: false },
  { href: '/account/profile', labelFa: 'اطلاعات حساب', exact: true },
  { href: '/account/addresses', labelFa: 'آدرس‌ها', exact: true },
  { href: '/account/wishlist', labelFa: 'علاقه‌مندی‌ها', exact: true },
  { href: '/account/reviews', labelFa: 'نظرات من', exact: true },
  { href: '/account/notifications', labelFa: 'اعلان‌ها', exact: true },
  { href: '/account/loyalty', labelFa: 'امتیاز و کد تخفیف', exact: true },
] as const;

export function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function isActiveLink(href: string, exact: boolean): boolean {
    return exact ? pathname === href : pathname.startsWith(href);
  }

  function handleLogout() {
    toast('از حساب کاربری خارج شدید');
    router.push('/');
  }

  return (
    <aside aria-label="منوی حساب کاربری" className="min-w-0">
      {/* Desktop Sticky Sidebar */}
      <div className="hidden space-y-6 lg:sticky lg:top-28 lg:block">
        <div className="space-y-1.5 border-b border-line pb-5">
          <p className="text-base font-semibold text-ink">
            {MOCK_USER_PROFILE.firstName} {MOCK_USER_PROFILE.lastName}
          </p>
          <p dir="ltr" className="text-start text-xs text-muted-foreground">
            {MOCK_USER_PROFILE.mobileDisplay}
          </p>
          <p className="text-xs font-medium text-gold-text">
            {MOCK_USER_PROFILE.tierShortFa} ·{' '}
            {formatNumberFa(MOCK_USER_PROFILE.points)} امتیاز
          </p>
        </div>

        <nav className="space-y-1">
          {ACCOUNT_NAV_ITEMS.map((item) => {
            const active = isActiveLink(item.href, item.exact);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'block border-s-2 py-2.5 ps-3.5 text-sm transition-colors',
                  active
                    ? 'border-gold-text font-semibold text-ink'
                    : 'border-transparent text-ink-2 hover:text-ink',
                )}
              >
                {item.labelFa}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-line pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer ps-4 text-sm font-medium text-sale transition-opacity hover:opacity-75"
          >
            خروج
          </button>
        </div>
      </div>

      {/* Mobile Compact Header + Horizontal Tab Strip */}
      <div className="space-y-4 border-b border-line pb-4 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">
              {MOCK_USER_PROFILE.firstName} {MOCK_USER_PROFILE.lastName}
            </p>
            <p className="text-xs text-gold-text">
              {MOCK_USER_PROFILE.tierShortFa} ·{' '}
              {formatNumberFa(MOCK_USER_PROFILE.points)} امتیاز
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer text-xs font-medium text-sale"
          >
            خروج
          </button>
        </div>

        <nav className="flex [scrollbar-width:none] gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
          {ACCOUNT_NAV_ITEMS.map((item) => {
            const active = isActiveLink(item.href, item.exact);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition-colors',
                  active
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2',
                )}
              >
                {item.labelFa}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
