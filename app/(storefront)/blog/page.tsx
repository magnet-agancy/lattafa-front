// app/(storefront)/blog/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';

import { AtelierImage } from '@/components/shared/atelier-image';
import { BLOG_POSTS } from '@/features/brand/data/blog-posts';

export const metadata: Metadata = {
  title: 'مجله عطر لطافه',
  description:
    'مقالات تخصصی مقایسه عطرهای لطافه، راهنمای انتخاب رایحه بر اساس فصل، آموزش لایه‌سازی و تشخیص اصالت.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  return (
    <section className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
      <header className="space-y-2 border-b border-line pb-6">
        <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
          مجله عطر
        </p>
        <h1 className="text-2xl font-semibold text-ink lg:text-[40px]">
          یادداشت‌ها و راهنمای انتخاب رایحه
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="h-full">
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col border border-line bg-white transition-colors hover:border-ink"
            >
              <div className="relative block aspect-[16/10] overflow-hidden bg-sand">
                <AtelierImage
                  src={post.image}
                  alt={post.titleFa}
                  placeholderLabel={post.categoryFa}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-medium text-gold-text">
                    {post.categoryFa} · {post.readTimeFa}
                  </p>
                  <h2 className="text-base leading-7 font-semibold text-ink transition-colors group-hover:text-gold-text">
                    {post.titleFa}
                  </h2>
                  <p className="text-xs leading-7 text-ink-2">
                    {post.excerptFa}
                  </p>
                </div>

                <p className="border-t border-line/60 pt-3 text-[11px] text-muted-foreground">
                  {post.dateJalali}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
