import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 't1',
    quoteFa:
      'ماندگاری‌اش تا آخر شب روی لباس می‌ماند. بسته‌بندی هم کاملاً اصل بود.',
    authorFa: 'سارا، تهران',
    productEn: 'Khamrah',
  },
  {
    id: 't2',
    quoteFa: 'کد اصالت را قبل از باز کردن چک کردم، خیالم راحت شد.',
    authorFa: 'امیر، شیراز',
    productEn: 'Asad',
  },
  {
    id: 't3',
    quoteFa: 'برای هدیه گرفتم، جعبه خیلی شیک بود و یک‌روزه رسید.',
    authorFa: 'نگار، اصفهان',
    productEn: 'Yara',
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-16 lg:py-24"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h2
          id="testimonials-heading"
          className="text-2xl font-semibold text-ink lg:text-[32px]"
        >
          از زبان مشتریان
        </h2>

        <p className="text-xs font-medium text-muted-foreground sm:text-sm">
          ۴٫۸ از ۱٬۲۴۰ نظر تأییدشده
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <figure
            key={item.id}
            className="flex flex-col justify-between space-y-6 border border-line bg-cream p-6"
          >
            <div className="space-y-4">
              <div
                aria-label="امتیاز ۵ از ۵"
                className="flex items-center gap-1"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden={true}
                    className="size-3.5 fill-gold text-gold"
                  />
                ))}
              </div>

              <blockquote className="text-sm leading-8 text-ink-2">
                «{item.quoteFa}»
              </blockquote>
            </div>

            <figcaption className="flex items-center justify-between border-t border-line/60 pt-4 text-xs text-muted-foreground">
              <span>{item.authorFa}</span>
              <span dir="ltr" className="font-display text-sm text-ink">
                {item.productEn}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
