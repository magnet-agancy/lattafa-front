import type { Metadata } from 'next';
import Link from 'next/link';

import { AtelierImage } from '@/components/shared/atelier-image';

export const metadata: Metadata = {
  title: 'درباره ما | نمایندگی رسمی لطافه در ایران',
  description:
    'آشنایی با میراث عطرسازی لطافه امارات، مسیر رسمی واردات با کد IRC سازمان غذا و دارو و ضمانت اصالت محصولات در ایران.',
  alternates: { canonical: '/about' },
};

const BRAND_PILLARS = [
  {
    number: '۰۱',
    titleFa: 'اصالت',
    bodyFa: 'هیچ کالایی از بازار آزاد یا واسطه تهیه نمی‌شود.',
  },
  {
    number: '۰۲',
    titleFa: 'نگهداری درست',
    bodyFa: 'انبار با دمای کنترل‌شده و دور از نور مستقیم خورشید.',
  },
  {
    number: '۰۳',
    titleFa: 'قیمت منصفانه',
    bodyFa: 'قیمت مصرف‌کننده یکسان در همه فروشندگان مجاز.',
  },
] as const;

const MILESTONES = [
  { year: '1980s', labelFa: 'تأسیس خانه عطر لطافه در امارات متحده عربی' },
  { year: '۱۴۰۰', labelFa: 'آغاز همکاری رسمی در ایران' },
  { year: '۱۴۰۳', labelFa: 'راه‌اندازی برچسب اصالت هولوگرام و QR' },
  { year: '۱۴۰۵', labelFa: 'افتتاح فروشگاه آنلاین رسمی لطافه ایران' },
] as const;

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-[1440px] space-y-16 px-4 py-10 sm:px-6 lg:space-y-24 lg:px-16 lg:py-16">
      {/* Hero Intro */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            داستان ما · نمایندگی رسمی
          </p>
          <h1 className="text-3xl leading-[1.3] font-semibold text-ink lg:text-[44px]">
            میراث عطرسازی عربی، از دبی تا ایران
          </h1>
        </div>

        <p className="text-sm leading-8 text-ink-2 lg:col-span-5">
          لطافه در امارات متحده عربی پایه‌گذاری شد و امروز یکی از
          شناخته‌شده‌ترین خانه‌های عطر خاورمیانه است. ما نمایندگی رسمی این برند
          در ایران هستیم و هر بطری را مستقیم از لطافه وارد می‌کنیم.
        </p>
      </header>

      {/* Full-Width Atelier Visual */}
      <div className="relative aspect-[16/7] w-full overflow-hidden border border-line bg-sand">
        <AtelierImage
          src="/images/brand/atelier-dubai.webp"
          alt="آتلیه لطافه در دبی"
          placeholderLabel="full-width Lattafa atelier / Dubai"
          sizes="100vw"
          priority={true}
        />
      </div>

      {/* Official Import & Certificates */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            تنها مسیر رسمی ورود لطافه به ایران
          </p>
          <h2 className="text-2xl font-semibold text-ink lg:text-[32px]">
            واردات مستقیم با مجوز رسمی و کد IRC
          </h2>
          <p className="text-sm leading-8 text-ink-2">
            قرارداد نمایندگی ما با لطافه امارات ثبت شده است. محصولات با مجوز
            سازمان غذا و دارو و کد IRC وارد می‌شوند و روی هر بسته برچسب اصالت با
            کد یکتا و QR قرار دارد.
          </p>
          <div className="pt-2">
            <Link
              href="/authenticity"
              className="inline-flex items-center justify-center bg-ink px-7 py-3 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
            >
              استعلام اصالت محصول
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="relative aspect-[3/4] overflow-hidden border border-line bg-sand">
            <AtelierImage
              src="/images/brand/representation-certificate.webp"
              alt="گواهی نمایندگی رسمی لطافه"
              placeholderLabel="certificate of representation (scan)"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden border border-line bg-sand">
            <AtelierImage
              src="/images/brand/irc-import-permit.webp"
              alt="مجوز واردات سازمان غذا و دارو و کد IRC"
              placeholderLabel="IRC / FDA import permit (scan)"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </div>
        </div>
      </section>

      {/* 3 Brand Pillars */}
      <section className="grid border-s border-t border-line md:grid-cols-3">
        {BRAND_PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className="space-y-3 border-e border-b border-line bg-cream p-8"
          >
            <span className="font-display text-3xl text-gold-text">
              {pillar.number}
            </span>
            <h3 className="text-lg font-semibold text-ink">{pillar.titleFa}</h3>
            <p className="text-sm leading-7 text-ink-2">{pillar.bodyFa}</p>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="space-y-8 border-t border-line pt-12">
        <h2 className="text-2xl font-semibold text-ink lg:text-[32px]">
          مسیر ما
        </h2>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((item) => (
            <li
              key={item.year}
              className="space-y-2 border-t-2 border-ink pt-4"
            >
              <p className="font-display text-2xl font-medium text-gold-text">
                {item.year}
              </p>
              <p className="text-sm leading-7 text-ink">{item.labelFa}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
