import type { Metadata } from 'next';

import { FaqExplorer } from '@/features/brand/components/faq-explorer';
import { getFaqData } from '@/lib/mock-api';

export const metadata: Metadata = {
  title: 'سؤالات متداول',
  description:
    'پاسخ به پرسش‌های متداول درباره اصالت عطرهای لطافه، زمان و هزینه ارسال، پرداخت امن و شرایط مرجوعی.',
  alternates: { canonical: '/faq' },
};

export default async function FaqPage() {
  const faq = await getFaqData();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.questionFa,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answerFa,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <header className="space-y-2">
        <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
          راهنمای خرید
        </p>
        <h1 className="text-2xl font-semibold text-ink lg:text-[40px]">
          سؤالات متداول
        </h1>
      </header>

      <FaqExplorer categories={faq.categories} items={faq.items} />
    </section>
  );
}
