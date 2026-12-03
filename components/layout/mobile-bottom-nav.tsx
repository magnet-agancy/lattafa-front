// In components/layout/mobile-bottom-nav.tsx
'use client';

import { Home, Search, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/ui-store';

export function MobileBottomNav() {
  const pathname = usePathname();
  const openSearch = useUiStore((state) => state.openSearch);

  return (
    <nav
      aria-label="منوی پایین موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 backdrop-blur-xs lg:hidden"
    >
      <ul className="grid grid-cols-4 pb-[env(safe-area-inset-bottom)]">
        <li>
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-colors',
              pathname === '/'
                ? 'font-semibold text-ink'
                : 'text-muted-foreground hover:text-ink',
            )}
          >
            <Home
              aria-hidden={true}
              className={cn(
                'size-4',
                pathname === '/' ? 'text-gold-text' : 'text-muted-foreground',
              )}
            />
            <span>خانه</span>
          </Link>
        </li>

        <li>
          <button
            type="button"
            onClick={openSearch}
            className="flex w-full flex-col items-center justify-center gap-1 py-2.5 text-[11px] text-muted-foreground transition-colors hover:text-ink"
          >
            <Search aria-hidden={true} className="size-4" />
            <span>جستجو</span>
          </button>
        </li>

        <li>
          <Link
            href="/cart"
            aria-current={pathname.startsWith('/cart') ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-colors',
              pathname.startsWith('/cart')
                ? 'font-semibold text-ink'
                : 'text-muted-foreground hover:text-ink',
            )}
          >
            <ShoppingBag
              aria-hidden={true}
              className={cn(
                'size-4',
                pathname.startsWith('/cart')
                  ? 'text-gold-text'
                  : 'text-muted-foreground',
              )}
            />
            <span>سبد</span>
          </Link>
        </li>

        <li>
          <Link
            href="/account"
            aria-current={pathname.startsWith('/account') ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-colors',
              pathname.startsWith('/account')
                ? 'font-semibold text-ink'
                : 'text-muted-foreground hover:text-ink',
            )}
          >
            <User
              aria-hidden={true}
              className={cn(
                'size-4',
                pathname.startsWith('/account')
                  ? 'text-gold-text'
                  : 'text-muted-foreground',
              )}
            />
            <span>حساب</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
