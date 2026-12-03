import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatToman } from '@/lib/format';
import { getAllPolicySlugs, getPolicyBySlug } from '@/lib/mock-api';

interface PolicyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getAllPolicySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = await getPolicyBySlug(slug);

  if (!policy) {
    return { title: 'صفحه پیدا نشد' };
  }

  return {
    title: policy.titleFa,
    description: `${policy.titleFa} فروشگاه رسمی لطافه ایران — آخرین به‌روزرسانی ${policy.updatedAtJalali}.`,
    alternates: { canonical: `/policies/${policy.slug}` },
  };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  const policy = await getPolicyBySlug(slug);

  if (!policy) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
      <header className="mb-10 space-y-2 border-b border-line pb-6">
        <p className="text-xs text-muted-foreground">
          آخرین به‌روزرسانی: {policy.updatedAtJalali}
        </p>
        <h1 className="text-2xl font-semibold text-ink lg:text-[40px]">
          {policy.titleFa}
        </h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-12">
        {/* Sticky TOC */}
        <aside className="lg:col-span-3">
          <div className="sticky top-28 space-y-4 border-s border-line ps-5">
            <p className="text-xs font-semibold text-ink">در این صفحه</p>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              {policy.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="transition-colors hover:text-ink"
                  >
                    {section.headingFa}
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-4 text-xs">
              <Link
                href="/faq"
                className="text-gold-text underline underline-offset-4 hover:text-ink"
              >
                مشاهده سؤالات متداول
              </Link>
            </div>
          </div>
        </aside>

        {/* Policy Body */}
        <div className="space-y-10 lg:col-span-9">
          {policy.shippingTable.length > 0 ? (
            <div className="border border-line bg-white">
              <Table>
                <TableHeader>
                  <TableRow className="border-line bg-sand/50">
                    <TableHead className="text-start text-xs font-semibold text-ink">
                      روش ارسال
                    </TableHead>
                    <TableHead className="text-start text-xs font-semibold text-ink">
                      زمان تحویل
                    </TableHead>
                    <TableHead className="text-end text-xs font-semibold text-ink">
                      هزینه
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {policy.shippingTable.map((row) => (
                    <TableRow key={row.methodFa} className="border-line">
                      <TableCell className="text-sm font-medium text-ink">
                        {row.methodFa}
                      </TableCell>
                      <TableCell className="text-xs text-ink-2">
                        {row.etaFa}
                      </TableCell>
                      <TableCell className="text-end text-sm font-medium text-ink">
                        {formatToman(row.costToman)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : null}

          <div className="space-y-10">
            {policy.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-3 border-b border-line/60 pb-8 last:border-b-0"
              >
                <h2 className="text-xl font-semibold text-ink">
                  {section.headingFa}
                </h2>
                <p className="text-sm leading-8 text-ink-2">{section.bodyFa}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
