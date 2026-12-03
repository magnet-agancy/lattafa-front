import { Search } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-cream px-4 py-16 text-center">
      <div className="w-full max-w-md space-y-6 border border-line bg-white p-8 shadow-[var(--shadow-floating)]">
        <p
          dir="ltr"
          className="font-display text-6xl font-normal text-gold-text"
        >
          404
        </p>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink">
            این صفحه رایحه‌ای ندارد
          </h1>
          <p className="text-sm leading-7 text-muted-foreground">
            ممکن است آدرس تغییر کرده باشد. از جستجو یا پرفروش‌ها شروع کنید.
          </p>
        </div>

        <form action="/shop" method="get" className="flex border border-ink">
          <label htmlFor="not-found-search" className="sr-only">
            جستجوی عطر
          </label>
          <input
            id="not-found-search"
            name="q"
            type="text"
            placeholder="جستجوی عطر..."
            className="h-11 min-w-0 flex-1 bg-cream px-3.5 text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            aria-label="جستجو"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center bg-ink text-cream hover:bg-ink-2"
          >
            <Search aria-hidden={true} className="size-4" />
          </button>
        </form>

        <div className="flex flex-col gap-2.5 pt-1">
          <Link
            href="/"
            className="w-full bg-ink py-3 text-xs font-medium text-cream hover:bg-ink-2"
          >
            بازگشت به خانه
          </Link>
          <Link
            href="/shop?sort=best"
            className="w-full border border-line py-3 text-xs font-medium text-ink hover:border-ink"
          >
            مشاهده پرفروش‌ها
          </Link>
        </div>
      </div>
    </main>
  );
}
