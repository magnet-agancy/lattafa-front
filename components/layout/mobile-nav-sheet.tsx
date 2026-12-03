// components/layout/mobile-nav-sheet.tsx
'use client';

import { ChevronDown, Menu, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { LattafaLogo } from '@/components/layout/lattafa-logo';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/ui-store';
import type { FragranceFamily } from '@/types/domain';

interface MobileNavSheetProps {
  families: FragranceFamily[];
}

const MOBILE_PRIMARY_LINKS = [
  { href: '/shop', label: 'فروشگاه' },
  { href: '/shop?gender=men', label: 'مردانه' },
  { href: '/shop?gender=women', label: 'زنانه' },
  { href: '/shop?gender=unisex', label: 'یونیسکس' },
  { href: '/scent-finder', label: 'عطریاب' },
  { href: '/blog', label: 'مجله عطر' },
  { href: '/authenticity', label: 'استعلام اصالت' },
  { href: '/track-order', label: 'پیگیری سفارش' },
  { href: '/about', label: 'درباره ما' },
] as const;

export function MobileNavSheet({ families }: MobileNavSheetProps) {
  const [open, setOpen] = useState(false);
  const [familiesExpanded, setFamiliesExpanded] = useState(false);
  const openSearch = useUiStore((state) => state.openSearch);

  function handleOpenSearch() {
    setOpen(false);
    openSearch();
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="باز کردن منو"
            className="inline-flex size-10 items-center justify-center text-ink transition-colors hover:text-gold-text"
          />
        }
      >
        <Menu aria-hidden={true} className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex h-dvh w-[320px] max-w-[85vw] flex-col overflow-hidden border-s border-line bg-cream p-0"
      >
        <SheetHeader className="shrink-0 border-b border-line px-5 py-4 text-start">
          <SheetTitle className="sr-only">منوی فروشگاه لطافه ایران</SheetTitle>
          <LattafaLogo compact={true} className="items-start text-start" />
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 py-4">
          <button
            type="button"
            onClick={handleOpenSearch}
            className="mb-4 flex w-full items-center gap-2 border border-line bg-white px-3 py-2.5 text-start text-xs text-muted-foreground transition-colors hover:border-ink"
          >
            <Search aria-hidden={true} className="size-4 shrink-0 text-ink" />
            <span className="truncate">جستجوی عطر، نت یا عطر مشابه...</span>
          </button>

          <nav aria-label="ناوبری موبایل" className="divide-y divide-line/60">
            {MOBILE_PRIMARY_LINKS.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-medium text-ink transition-colors hover:text-gold-text"
              >
                {item.label}
              </Link>
            ))}

            <div className="py-3">
              <button
                type="button"
                aria-expanded={familiesExpanded}
                onClick={() => setFamiliesExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between text-sm font-medium text-ink"
              >
                <span>رایحه‌ها</span>
                <ChevronDown
                  aria-hidden={true}
                  className={cn(
                    'size-4 transition-transform duration-200',
                    familiesExpanded ? 'rotate-180' : '',
                  )}
                />
              </button>

              {familiesExpanded ? (
                <ul className="mt-3 grid grid-cols-2 gap-1.5">
                  {families.map((family) => (
                    <li key={family.slug}>
                      <Link
                        href={`/shop?family=${encodeURIComponent(family.slug)}`}
                        onClick={() => setOpen(false)}
                        className="block border border-line/70 bg-sand/50 px-2.5 py-2 text-xs text-ink transition-colors hover:border-ink"
                      >
                        {family.nameFa}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {MOBILE_PRIMARY_LINKS.slice(4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm text-ink-2 transition-colors hover:text-gold-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="shrink-0 border-t border-line bg-sand/60 px-5 py-3 text-xs text-muted-foreground">
          نمایندگی رسمی لطافه در ایران
        </div>
      </SheetContent>
    </Sheet>
  );
}
