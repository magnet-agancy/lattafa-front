import Link from 'next/link';

export function ScentFinderAndAuthBanner() {
  return (
    <section
      aria-label="عطریاب و استعلام اصالت"
      className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-16 lg:py-20"
    >
      <div className="grid border border-line lg:grid-cols-2">
        {/* Scent Finder */}
        <div className="flex flex-col justify-between space-y-6 border-b border-line bg-sand/60 p-8 lg:border-e lg:border-b-0 lg:p-12">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              عطریاب · ۶ سؤال
            </p>
            <h2 className="text-2xl font-semibold text-ink lg:text-[28px]">
              نمی‌دانید از کجا شروع کنید؟
            </h2>
            <p className="max-w-md text-sm leading-8 text-ink-2">
              در کمتر از یک دقیقه سه عطر متناسب با سلیقه، فصل و موقعیت مورد
              نظرتان پیشنهاد می‌دهیم.
            </p>
          </div>

          <div>
            <Link
              href="/scent-finder"
              className="inline-flex items-center justify-center bg-ink px-7 py-3 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
            >
              شروع عطریاب
            </Link>
          </div>
        </div>

        {/* Authenticity Check */}
        <div className="flex flex-col justify-between space-y-6 bg-cream p-8 lg:p-12">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              اصالت تضمین‌شده
            </p>
            <h2 className="text-2xl font-semibold text-ink lg:text-[28px]">
              نمایندگی رسمی لطافه در ایران
            </h2>
            <p className="max-w-md text-sm leading-8 text-ink-2">
              هر بطری کد یکتا و QR دارد. پیش از باز کردن پلمب، اصالت آن را
              آنلاین استعلام کنید.
            </p>
          </div>

          <div>
            <Link
              href="/authenticity"
              className="inline-flex items-center justify-center border border-ink bg-transparent px-7 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              استعلام اصالت
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
