'use client';

import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { useState } from 'react';

import { AtelierImage } from '@/components/shared/atelier-image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatNumberFa } from '@/lib/format';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  nameEn: string;
  nameFa: string;
  images: string[];
  videoUrl: string | null;
}

interface GallerySlide {
  id: string;
  type: 'image' | 'video';
  src: string;
  label: string;
}

export function ProductGallery({
  nameEn,
  nameFa,
  images,
  videoUrl,
}: ProductGalleryProps) {
  const slides: GallerySlide[] = [
    ...images.map((src, index) => ({
      id: `img-${index}`,
      type: 'image' as const,
      src,
      label:
        index === 0
          ? `${nameEn} · main image`
          : `${nameEn} · view ${index + 1}`,
    })),
    ...(videoUrl
      ? [
          {
            id: 'video-0',
            type: 'video' as const,
            src: images[0] ?? '',
            label: `${nameEn} · video preview`,
          },
        ]
      : []),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  if (!activeSlide) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Main Stage */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden border border-line bg-sand">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`بزرگ‌نمایی تصویر ${nameFa}`}
          className="relative block h-full w-full cursor-zoom-in"
        >
          <AtelierImage
            src={activeSlide.src}
            alt={`${nameFa} — ${nameEn}`}
            placeholderLabel={activeSlide.label}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={activeIndex === 0}
            className="transition-transform duration-[600ms] ease-[var(--ease-atelier)] group-hover:scale-[1.04]"
          />

          {activeSlide.type === 'video' ? (
            <span className="absolute inset-0 flex items-center justify-center bg-ink/25">
              <span className="inline-flex items-center gap-2 border border-cream/80 bg-ink/85 px-5 py-2.5 text-xs font-medium text-cream">
                <Play aria-hidden={true} className="size-3.5 fill-current" />
                <span>پخش ویدیوی معرفی</span>
              </span>
            </span>
          ) : null}
        </button>

        {/* Slide Counter & Zoom Hint */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between">
          <span className="bg-cream/90 px-2.5 py-1 text-xs font-medium text-ink">
            {formatNumberFa(activeIndex + 1)} / {formatNumberFa(slides.length)}
          </span>

          <span className="hidden items-center gap-1.5 bg-cream/90 px-2.5 py-1 text-[11px] text-ink-2 sm:inline-flex">
            <Expand aria-hidden={true} className="size-3" />
            <span>کلیک برای بزرگ‌نمایی</span>
          </span>
        </div>

        {/* Mobile / Hover Prev-Next Controls */}
        {slides.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="تصویر قبلی"
              onClick={goPrev}
              className="absolute start-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-line bg-cream/90 text-ink transition-opacity hover:border-ink lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronRight aria-hidden={true} className="size-4" />
            </button>
            <button
              type="button"
              aria-label="تصویر بعدی"
              onClick={goNext}
              className="absolute end-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center border border-line bg-cream/90 text-ink transition-opacity hover:border-ink lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronLeft aria-hidden={true} className="size-4" />
            </button>
          </>
        ) : null}
      </div>

      {/* Thumbnail Strip */}
      {slides.length > 1 ? (
        <ul className="grid grid-cols-5 gap-2.5">
          {slides.map((slide, index) => {
            const isSelected = index === activeIndex;

            return (
              <li key={slide.id}>
                <button
                  type="button"
                  aria-label={`نمایش اسلاید ${formatNumberFa(index + 1)}`}
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'relative block aspect-square w-full overflow-hidden border bg-sand transition-colors',
                    isSelected
                      ? 'border-ink ring-1 ring-ink'
                      : 'border-line opacity-75 hover:opacity-100',
                  )}
                >
                  <AtelierImage
                    src={slide.src}
                    alt={`${nameFa} تصویر ${index + 1}`}
                    placeholderLabel={
                      slide.type === 'video' ? 'video' : `${index + 1}`
                    }
                    sizes="96px"
                  />

                  {slide.type === 'video' ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/35 text-cream">
                      <Play
                        aria-hidden={true}
                        className="size-4 fill-current"
                      />
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-w-4xl gap-0 border border-line bg-cream p-0 shadow-[var(--shadow-floating)] sm:max-w-4xl"
        >
          <DialogHeader className="flex flex-row items-center justify-between border-b border-line px-5 py-3.5">
            <DialogTitle className="flex items-baseline gap-2 text-sm font-medium text-ink">
              <span>{nameFa}</span>
              <span
                dir="ltr"
                className="font-display text-base text-muted-foreground"
              >
                {nameEn}
              </span>
              <span className="text-xs text-muted-foreground">
                ({formatNumberFa(activeIndex + 1)} /{' '}
                {formatNumberFa(slides.length)})
              </span>
            </DialogTitle>

            <button
              type="button"
              aria-label="بستن گالری"
              onClick={() => setLightboxOpen(false)}
              className="inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:bg-sand hover:text-ink"
            >
              <X aria-hidden={true} className="size-4" />
            </button>
          </DialogHeader>

          <div className="relative aspect-[4/3] w-full bg-sand">
            <AtelierImage
              src={activeSlide.src}
              alt={`${nameFa} — نمای بزرگ`}
              placeholderLabel={activeSlide.label}
              sizes="(max-width: 1024px) 100vw, 896px"
              priority={true}
            />

            {slides.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="تصویر قبلی"
                  onClick={goPrev}
                  className="absolute start-4 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center border border-line bg-cream/95 text-ink hover:border-ink"
                >
                  <ChevronRight aria-hidden={true} className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="تصویر بعدی"
                  onClick={goNext}
                  className="absolute end-4 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center border border-line bg-cream/95 text-ink hover:border-ink"
                >
                  <ChevronLeft aria-hidden={true} className="size-5" />
                </button>
              </>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
