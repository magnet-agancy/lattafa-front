'use client';

import { useQuery } from '@tanstack/react-query';
import { ArrowUpLeft, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { AtelierImage } from '@/components/shared/atelier-image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatNumberFa, formatToman, toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/ui-store';
import type { Gender, SearchResponsePayload } from '@/types/domain';

const GENDER_LABELS: Record<Gender, string> = {
  men: 'مردانه',
  women: 'زنانه',
  unisex: 'یونیسکس',
};

interface GlobalSearchModalProps {
  trendingQueries: string[];
}

async function fetchSearchResults(
  query: string,
): Promise<SearchResponsePayload> {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('خطا در جستجو');
  }
  return response.json() as Promise<SearchResponsePayload>;
}

export function GlobalSearchModal({ trendingQueries }: GlobalSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const searchOpen = useUiStore((state) => state.searchOpen);
  const setSearchOpen = useUiStore((state) => state.setSearchOpen);
  const openSearch = useUiStore((state) => state.openSearch);

  const [rawInput, setRawInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawInput.trim());
      setHighlightedIndex(0);
    }, 150);

    return () => window.clearTimeout(timer);
  }, [rawInput]);

  // Global "/" shortcut on every storefront page
  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable === true;

      if (isEditable) {
        return;
      }

      event.preventDefault();
      openSearch();
    }

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [openSearch]);

  const { data, isFetching } = useQuery({
    queryKey: ['perfume-search', debouncedQuery],
    queryFn: () => fetchSearchResults(debouncedQuery),
    enabled: searchOpen && debouncedQuery.length >= 2,
    staleTime: 30_000,
  });

  const products = data?.products ?? [];
  const collections = data?.collections ?? [];
  const notes = data?.notes ?? [];
  const similarTo = data?.similarTo ?? [];

  function navigateAndClose(href: string) {
    setSearchOpen(false);
    router.push(href);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' && products.length > 0) {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % products.length);
    } else if (event.key === 'ArrowUp' && products.length > 0) {
      event.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + products.length) % products.length,
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const selected = products[highlightedIndex];
      if (selected) {
        navigateAndClose(`/perfumes/${selected.slug}`);
      } else if (rawInput.trim().length > 0) {
        navigateAndClose(`/shop?q=${encodeURIComponent(rawInput.trim())}`);
      }
    }
  }

  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent
        showCloseButton={false}
        className="max-w-3xl gap-0 border border-line bg-cream p-0 shadow-[var(--shadow-floating)] sm:max-w-3xl"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>جستجوی سریع عطرهای لطافه</DialogTitle>
        </DialogHeader>

        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-ink bg-white px-4 py-3.5">
          <Search aria-hidden={true} className="size-4 shrink-0 text-ink" />

          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            autoComplete="off"
            autoFocus={true}
            value={rawInput}
            onChange={(event) => setRawInput(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="نام عطر، نت (مثل زعفران) یا «شبیه به...» (مثل Angels’ Share)"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
          />

          {rawInput ? (
            <button
              type="button"
              onClick={() => {
                setRawInput('');
                setDebouncedQuery('');
                inputRef.current?.focus();
              }}
              className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-ink"
            >
              پاک کردن
            </button>
          ) : null}

          <span aria-hidden={true} className="h-4 w-px shrink-0 bg-line" />

          <button
            type="button"
            aria-label="بستن جستجو"
            onClick={() => setSearchOpen(false)}
            className="inline-flex size-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-sand hover:text-ink"
          >
            <X aria-hidden={true} className="size-4" />
          </button>
        </div>

        {/* Body */}
        {debouncedQuery.length < 2 ? (
          <div className="space-y-4 p-6">
            <p className="text-xs font-medium text-muted-foreground">
              جستجوهای پرطرفدار
            </p>
            <div className="flex flex-wrap gap-2">
              {trendingQueries.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setRawInput(term);
                    setDebouncedQuery(term);
                  }}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs text-ink transition-colors hover:border-ink"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : isFetching ? (
          <div className="grid gap-4 p-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-7">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-16 animate-pulse bg-sand" />
              ))}
            </div>
            <div className="space-y-3 md:col-span-5">
              <div className="h-24 animate-pulse bg-sand" />
            </div>
          </div>
        ) : products.length === 0 &&
          collections.length === 0 &&
          similarTo.length === 0 ? (
          <div className="space-y-2 p-8 text-center">
            <p className="text-sm font-medium text-ink">
              نتیجه‌ای برای «{debouncedQuery}» پیدا نشد.
            </p>
            <p className="text-xs text-muted-foreground">
              با نام انگلیسی (مثل Khamrah)، نت بویایی (مثل وانیل) یا نام عطر
              مشابه امتحان کنید.
            </p>
          </div>
        ) : (
          <div className="grid max-h-[68vh] divide-y divide-line overflow-y-auto md:grid-cols-12 md:divide-x md:divide-y-0 md:divide-x-reverse">
            <div className="p-5 md:col-span-7">
              <p className="mb-3 text-xs font-medium text-muted-foreground">
                محصولات
              </p>

              <ul className="space-y-1.5">
                {products.map((product, index) => {
                  const isHighlighted = index === highlightedIndex;

                  return (
                    <li key={product.slug}>
                      <Link
                        href={`/perfumes/${product.slug}`}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => setSearchOpen(false)}
                        className={cn(
                          'flex items-center justify-between gap-3 p-2.5 transition-colors',
                          isHighlighted ? 'bg-sand' : 'hover:bg-sand/60',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative size-12 shrink-0 overflow-hidden bg-sand">
                            <AtelierImage
                              src={product.image}
                              alt={product.nameFa}
                              placeholderLabel={product.nameEn.slice(0, 1)}
                              sizes="48px"
                            />
                          </div>

                          <div>
                            <p
                              dir="ltr"
                              className="text-start font-display text-base leading-tight font-medium text-ink"
                            >
                              {product.nameEn}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {product.nameFa} · {GENDER_LABELS[product.gender]}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 text-xs font-semibold text-ink">
                          {formatToman(product.priceToman)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-6 bg-cream/60 p-5 md:col-span-5">
              {collections.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    کالکشن
                  </p>
                  <ul className="space-y-1.5">
                    {collections.map((col) => (
                      <li key={col.slug}>
                        <Link
                          href={`/shop?collection=${encodeURIComponent(col.slug)}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between border border-line bg-white px-3 py-2 text-xs font-medium text-ink hover:border-ink"
                        >
                          <span>
                            {col.nameFa} · {formatNumberFa(col.itemCount)} محصول
                          </span>
                          <ArrowUpLeft
                            aria-hidden={true}
                            className="size-3.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {notes.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    نت‌های مرتبط
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {notes.map((note) => (
                      <Link
                        key={note.slug}
                        href={`/shop?notes=${encodeURIComponent(note.slug)}`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink hover:border-ink"
                      >
                        {note.nameFa}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {similarTo.length > 0 ? (
                <div className="space-y-2.5 border-t border-line pt-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    شبیه به...
                  </p>
                  <ul className="space-y-2">
                    {similarTo.map((match) => (
                      <li
                        key={`${match.famousName}-${match.matchedProductSlug}`}
                      >
                        <Link
                          href={`/perfumes/${match.matchedProductSlug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between gap-2 text-xs text-ink hover:text-gold-text"
                        >
                          <span>
                            <span dir="ltr" className="font-medium">
                              {match.famousName}
                            </span>{' '}
                            ← {match.matchedProductNameFa}
                          </span>
                          <span className="font-semibold text-gold-text">
                            {toPersianDigits(match.similarityPercent)}٪
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] leading-5 text-muted-foreground">
                    فقط متن؛ بدون لوگو یا تصویر برند دیگر.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-sand/50 px-5 py-3 text-xs">
          <span
            dir="ltr"
            className="font-mono text-[11px] text-muted-foreground"
          >
            ↑↓ navigate · Enter open · Esc close
          </span>

          {data && data.totalProducts > 0 ? (
            <Link
              href={`/shop?q=${encodeURIComponent(debouncedQuery)}`}
              onClick={() => setSearchOpen(false)}
              className="font-medium text-ink underline underline-offset-4 hover:text-gold-text"
            >
              مشاهده همه {formatNumberFa(data.totalProducts)} نتیجه
            </Link>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
