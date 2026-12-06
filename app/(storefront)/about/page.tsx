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
    numberFa: '۱',
    titleFa: 'اصالت',
    bodyFa: 'هیچ کالایی از بازار آزاد یا واسطه تهیه نمی‌شود.',
  },
  {
    numberFa: '۲',
    titleFa: 'نگهداری درست',
    bodyFa: 'انبار با دمای کنترل‌شده، دور از نور مستقیم.',
  },
  {
    numberFa: '۳',
    titleFa: 'قیمت منصفانه',
    bodyFa: 'قیمت مصرف‌کننده یکسان در همه فروشندگان مجاز.',
  },
] as const;

const MILESTONES = [
  { yearFa: 'دهه ۱۹۸۰', labelFa: 'تأسیس لطافه در امارات' },
  { yearFa: '۱۴۰۰', labelFa: 'آغاز همکاری رسمی در ایران' },
  { yearFa: '۱۴۰۳', labelFa: 'راه‌اندازی برچسب اصالت QR' },
  { yearFa: '۱۴۰۵', labelFa: 'فروشگاه آنلاین رسمی' },
] as const;

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:px-6 lg:space-y-24 lg:px-16 lg:py-20">
      {/* Centered Editorial Hero (Matches Design) */}
      <header className="mx-auto max-w-2xl space-y-5 text-center">
        <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
          داستان ما
        </p>

        <h1 className="text-3xl leading-[1.35] font-semibold text-ink lg:text-[44px]">
          میراث عطرسازی عربی، از دبی تا ایران
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-8 text-ink-2 sm:text-base">
          لطافه در امارات متحده عربی پایه‌گذاری شد و امروز یکی از
          شناخته‌شده‌ترین خانه‌های عطر خاورمیانه است. ما نمایندگی رسمی این برند
          در ایران هستیم و هر بطری را مستقیم از لطافه وارد می‌کنیم.
        </p>
      </header>

      {/* Full-Width Atelier Visual */}
      <div className="relative aspect-[16/7] w-full overflow-hidden bg-sand">
        <AtelierImage
          src="/images/brand/atelier-dubai.webp"
          alt="آتلیه لطافه در دبی"
          placeholderLabel="full-width · Lattafa atelier / Dubai"
          sizes="(max-width: 1440px) 100vw, 1312px"
          priority={true}
        />
      </div>

      {/* Official Representation + Certificate & IRC Cards */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="space-y-5 lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            نمایندگی رسمی
          </p>

          <h2 className="text-2xl leading-[1.4] font-semibold text-ink lg:text-[32px]">
            تنها مسیر رسمی ورود لطافه به ایران
          </h2>

          <p className="text-sm leading-8 text-ink-2">
            قرارداد نمایندگی ما با لطافه امارات ثبت شده است. محصولات با مجوز
            سازمان غذا و دارو و کد IRC وارد می‌شوند و روی هر بسته برچسب اصالت با
            کد یکتا قرار دارد.
          </p>

          <div className="pt-2">
            <Link
              href="/authenticity"
              className="inline-flex items-center justify-center border border-ink bg-cream px-7 py-3 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              استعلام اصالت محصول
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <div className="relative aspect-[3/4] overflow-hidden border border-gold-text/60 bg-white p-3">
            <div className="relative h-full w-full overflow-hidden bg-white">
              <AtelierImage
                src="/images/brand/representation-certificate.webp"
                alt="گواهی نمایندگی رسمی لطافه"
                placeholderLabel="certificate of representation (scan)"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="bg-white bg-none"
              />
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden border border-line bg-white p-3">
            <div className="relative h-full w-full overflow-hidden bg-white">
              <AtelierImage
                src="/images/brand/irc-import-permit.webp"
                alt="مجوز واردات سازمان غذا و دارو و کد IRC"
                placeholderLabel="IRC / FDA import permit (scan)"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="bg-white bg-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Brand Pillars (Numerals without leading zeros: ۱، ۲، ۳) */}
      <section className="grid gap-8 border-y border-line py-12 md:grid-cols-3 md:gap-10">
        {BRAND_PILLARS.map((pillar) => (
          <div key={pillar.numberFa} className="space-y-3">
            <span className="block text-2xl font-semibold text-gold-text">
              {pillar.numberFa}
            </span>
            <h3 className="text-lg font-semibold text-ink">{pillar.titleFa}</h3>
            <p className="text-sm leading-7 text-ink-2">{pillar.bodyFa}</p>
          </div>
        ))}
      </section>

      {/* Timeline (Persian numerals) */}
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold text-ink lg:text-[32px]">
          مسیر ما
        </h2>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((item) => (
            <li
              key={item.yearFa}
              className="space-y-2 border-t border-line pt-5"
            >
              <p className="text-xl font-semibold text-gold-text">
                {item.yearFa}
              </p>
              <p className="text-sm leading-7 text-ink">{item.labelFa}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
