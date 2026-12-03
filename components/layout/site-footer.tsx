import Link from 'next/link';

import { LattafaLogo } from '@/components/layout/lattafa-logo';

const FOOTER_COLUMNS = [
  {
    title: 'فروشگاه',
    links: [
      { href: '/shop?gender=men', label: 'مردانه' },
      { href: '/shop?gender=women', label: 'زنانه' },
      { href: '/shop?gender=unisex', label: 'یونیسکس' },
      { href: '/gift-sets', label: 'ست‌های هدیه' },
      { href: '/scent-finder', label: 'عطریاب' },
    ],
  },
  {
    title: 'خدمات مشتریان',
    links: [
      { href: '/faq', label: 'سؤالات متداول' },
      { href: '/policies/shipping-returns', label: 'ارسال و مرجوعی' },
      { href: '/track-order', label: 'پیگیری سفارش' },
      { href: '/contact', label: 'تماس با ما' },
    ],
  },
  {
    title: 'لطافه',
    links: [
      { href: '/about', label: 'درباره ما' },
      { href: '/authenticity', label: 'تأیید اصالت' },
      { href: '/blog', label: 'مجله عطر' },
      { href: '/policies/privacy', label: 'حریم خصوصی' },
      { href: '/policies/terms', label: 'قوانین و مقررات' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-noir-text/10 bg-noir pb-20 text-noir-text lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="space-y-5 lg:col-span-5">
            <LattafaLogo tone="dark" className="items-start text-start" />

            <p className="max-w-sm text-sm leading-7 text-noir-text/75">
              عضو خبرنامه شوید و از عطرهای تازه، شارژ مجدد کالکشن‌ها و تخفیف‌های
              ویژه باخبر باشید.
            </p>

            <form
              action="/api/newsletter"
              method="post"
              className="flex max-w-md border border-noir-text/20 bg-noir"
            >
              <label htmlFor="footer-newsletter" className="sr-only">
                ایمیل یا شماره موبایل
              </label>
              <input
                id="footer-newsletter"
                name="contact"
                type="text"
                required={true}
                placeholder="ایمیل یا شماره موبایل"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-noir-text placeholder:text-noir-text/45 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-gold px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
              >
                عضویت
              </button>
            </form>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-4">
                <h2 className="text-xs font-semibold tracking-[0.08em] text-gold">
                  {column.title}
                </h2>
                <ul className="space-y-2.5 text-sm text-noir-text/80">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust & Legal Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-noir-text/15 pt-8 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center bg-white text-[11px] font-medium text-ink">
              enamad
            </div>
            <div className="flex h-16 w-16 items-center justify-center bg-white text-[11px] font-medium text-ink">
              samandehi
            </div>
            <div className="border border-noir-text/20 px-4 py-2 text-xs text-noir-text/80">
              پرداخت امن با زرین‌پال
            </div>
          </div>

          <div className="inline-flex items-center gap-2 border border-gold/50 px-5 py-2.5 text-xs text-noir-text">
            <span
              aria-hidden={true}
              className="inline-block size-1.5 rotate-45 bg-gold"
            />
            <span>نمایندگی رسمی لطافه در ایران</span>
          </div>

          <div className="flex flex-col items-center gap-1 text-xs text-noir-text/60 lg:items-end">
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold"
              >
                اینستاگرام
              </a>
              <span aria-hidden={true}>·</span>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold"
              >
                تلگرام
              </a>
              <span aria-hidden={true}>·</span>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold"
              >
                واتساپ
              </a>
            </div>
            <p>© ۱۴۰۵ — تمام حقوق محفوظ است</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
