import type { Metadata } from 'next';

import { ScentQuizFlow } from '@/features/scent-finder/components/scent-quiz-flow';
import { getAllProducts } from '@/lib/mock-api';

export const metadata: Metadata = {
  title: 'عطریاب | پیشنهاد هوشمند عطر لطافه',
  description:
    'با پاسخ به ۶ سؤال کوتاه، در کمتر از یک دقیقه سه عطر لطافه متناسب با سلیقه بویایی و فصل مورد نظرتان پیدا کنید.',
  alternates: { canonical: '/scent-finder' },
};

export default async function ScentFinderPage() {
  const products = await getAllProducts();

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
      <ScentQuizFlow products={products} />
    </section>
  );
}
