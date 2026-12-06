import Link from 'next/link';

import { AtelierImage } from '@/components/shared/atelier-image';

interface FeaturedCampaignBannerProps {
  eyebrowFa?: string;
  titleEn?: string;
  descriptionFa?: string;
  ctaLabelFa?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  placeholderLabel?: string;
}

export function FeaturedCampaignBanner({
  eyebrowFa = 'کالکشن ویژه',
  titleEn = 'Khamrah Qahwa',
  descriptionFa = 'قهوهٔ عربی تازه‌دم روی پایهٔ گرم خمره. نسخه‌ای عمیق‌تر برای کسانی که شب‌ها را دوست دارند.',
  ctaLabelFa = 'مشاهدهٔ کالکشن',
  ctaHref = '/shop?collection=khamrah',
  imageSrc = '/images/campaigns/khamrah-qahwa-editorial.webp',
  imageAlt = 'کالکشن ویژه خمره قهوه',
  placeholderLabel = 'editorial · Qahwa still life, coffee beans, brass',
}: FeaturedCampaignBannerProps) {
  return (
    <section
      aria-label={eyebrowFa}
      className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-16"
    >
      <div className="grid bg-noir text-noir-text lg:min-h-[440px] lg:grid-cols-12">
        {/* Copy Pane (Right side in RTL) */}
        <div className="flex flex-col justify-center space-y-5 px-6 py-10 text-start sm:px-10 lg:col-span-6 lg:px-16 lg:py-16">
          <p className="text-xs font-medium tracking-[0.1em] text-gold">
            {eyebrowFa}
          </p>

          <h2
            dir="ltr"
            className="text-start font-display text-4xl leading-[1.08] font-normal text-noir-text sm:text-5xl lg:text-6xl"
          >
            {titleEn}
          </h2>

          <p className="max-w-md text-sm leading-8 text-noir-text/80 sm:text-base">
            {descriptionFa}
          </p>

          <div className="pt-2">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center bg-gold px-8 py-3.5 text-xs font-medium text-ink transition-opacity hover:opacity-90 sm:text-sm"
            >
              {ctaLabelFa}
            </Link>
          </div>
        </div>

        {/* Dark Editorial Visual Pane (Left side in RTL) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1714] lg:col-span-6 lg:aspect-auto">
          <AtelierImage
            src={imageSrc}
            alt={imageAlt}
            placeholderLabel={placeholderLabel}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="bg-[#1a1714] bg-[repeating-linear-gradient(-45deg,#1a1714,#1a1714_14px,#221e1a_14px,#221e1a_28px)] [&>span]:text-noir-text/45"
          />
        </div>
      </div>
    </section>
  );
}
