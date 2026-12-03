// app/(storefront)/blog/[slug]/page.tsx
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AtelierImage } from '@/components/shared/atelier-image';
import { BLOG_POSTS } from '@/features/brand/data/blog-posts';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) {
    return { title: 'مقاله پیدا نشد' };
  }

  return {
    title: post.titleFa,
    description: post.excerptFa,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.titleFa,
    description: post.excerptFa,
    author: { '@type': 'Organization', name: 'لطافه ایران' },
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-ink"
      >
        <ArrowRight aria-hidden={true} className="size-4" />
        <span>بازگشت به مجله عطر</span>
      </Link>

      <header className="space-y-3">
        <p className="text-xs font-medium text-gold-text">
          {post.categoryFa} · {post.dateJalali} · {post.readTimeFa}
        </p>
        <h1 className="text-2xl leading-[1.45] font-semibold text-ink lg:text-[36px]">
          {post.titleFa}
        </h1>
      </header>

      <div className="relative aspect-[16/9] overflow-hidden border border-line bg-sand">
        <AtelierImage
          src={post.image}
          alt={post.titleFa}
          placeholderLabel={post.categoryFa}
          sizes="(max-width: 768px) 100vw, 768px"
          priority={true}
        />
      </div>

      <div className="space-y-6 text-base leading-9 text-ink-2">
        {post.paragraphsFa.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
