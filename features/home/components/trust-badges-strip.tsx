import { RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react';

const TRUST_PILLARS = [
  {
    icon: Sparkles,
    titleFa: '۱۰۰٪ اصل',
    subtitleFa: 'واردات مستقیم از لطافه امارات با کد QR',
  },
  {
    icon: Truck,
    titleFa: 'ارسال سریع',
    subtitleFa: 'رایگان برای سفارش‌های بالای ۳ میلیون تومان',
  },
  {
    icon: ShieldCheck,
    titleFa: 'پرداخت امن',
    subtitleFa: 'درگاه رسمی و رمزنگاری‌شده زرین‌پال',
  },
  {
    icon: RotateCcw,
    titleFa: 'مرجوعی آسان',
    subtitleFa: '۷ روز ضمانت بازگشت در حالت پلمب',
  },
] as const;

export function TrustBadgesStrip() {
  return (
    <section
      aria-label="مزایای خرید از لطافه ایران"
      className="border-y border-line bg-sand/40"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-12">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <li
                key={pillar.titleFa}
                className="flex flex-col items-center gap-3 text-center"
              >
                <div className="flex size-11 items-center justify-center rounded-full border border-line bg-cream text-gold-text">
                  <Icon aria-hidden={true} className="size-5 stroke-[1.5]" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-ink">
                    {pillar.titleFa}
                  </h3>
                  <p className="text-xs leading-6 text-muted-foreground">
                    {pillar.subtitleFa}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
