'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { AtelierImage } from '@/components/shared/atelier-image';
import { cn } from '@/lib/utils';

export interface HeroSlide {
  id: string;
  eyebrowFa: string;
  titleEn: string;
  descriptionFa: string;
  ctaLabelFa: string;
  ctaHref: string;
  image: string;
  placeholderLabel: string;
}

const SLIDE_DURATION_MS = 6000;

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const remainingMsRef = useRef(SLIDE_DURATION_MS);
  const trackedIndexRef = useRef(0);

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    if (trackedIndexRef.current !== activeIndex) {
      remainingMsRef.current = SLIDE_DURATION_MS;
      trackedIndexRef.current = activeIndex;
    }

    if (isPaused) {
      return;
    }

    const startedAt = performance.now();
    const timer = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS;
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, remainingMsRef.current);

    return () => {
      window.clearTimeout(timer);
      const elapsed = performance.now() - startedAt;
      remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
    };
  }, [activeIndex, isPaused, slides.length]);

  const activeSlide = slides[activeIndex];

  if (!activeSlide) {
    return null;
  }

  return (
    <section
      aria-label="معرفی کالکشن‌های شاخص"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="border-b border-line bg-cream"
    >
      <div className="mx-auto grid max-w-[1440px] lg:max-h-[720px] lg:min-h-[600px] lg:grid-cols-12">
        {/* Visual Pane */}
        <div className="relative aspect-[4/4] w-full overflow-hidden bg-sand lg:order-2 lg:col-span-6 lg:aspect-auto">
          {slides.map((slide, index) => {
            const isCurrent = index === activeIndex;

            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                className={cn(
                  'absolute inset-0 transition-opacity duration-700',
                  isCurrent ? 'z-10 opacity-100' : 'z-0 opacity-0',
                )}
              >
                <AtelierImage
                  src={slide.image}
                  alt={`${slide.eyebrowFa} — ${slide.titleEn}`}
                  placeholderLabel={slide.placeholderLabel}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={index === 0}
                />
              </div>
            );
          })}
        </div>

        {/* Copy Pane */}
        <div className="flex flex-col justify-between px-5 py-8 sm:px-8 lg:order-1 lg:col-span-6 lg:px-16 lg:py-16">
          <div className="my-auto space-y-5 text-start">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              {activeSlide.eyebrowFa}
            </p>

            <h1
              dir="ltr"
              className="text-start font-display text-5xl leading-[1.02] font-normal text-ink sm:text-6xl lg:text-8xl"
            >
              {activeSlide.titleEn}
            </h1>

            <p className="max-w-md text-base leading-8 text-ink-2">
              {activeSlide.descriptionFa}
            </p>

            <div className="pt-2">
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex w-full items-center justify-center bg-ink px-8 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-ink-2 sm:w-auto"
              >
                {activeSlide.ctaLabelFa}
              </Link>
            </div>
          </div>

          {/* Slide Progress Indicators */}
          <div
            role="tablist"
            aria-label="اسلایدهای هیرو"
            className="mt-8 flex items-center gap-2.5 lg:mt-12"
          >
            {slides.map((slide, index) => {
              const isCurrent = index === activeIndex;
              const isCompleted = index < activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`نمایش ${slide.eyebrowFa}`}
                  onClick={() => {
                    remainingMsRef.current = SLIDE_DURATION_MS;
                    setActiveIndex(index);
                  }}
                  className="group relative h-6 max-w-20 flex-1 cursor-pointer py-2.5"
                >
                  <span className="relative block h-[2px] w-full overflow-hidden bg-line">
                    {isCompleted ? (
                      <span className="absolute inset-0 bg-ink/45" />
                    ) : null}

                    {isCurrent ? (
                      <span
                        key={`${slide.id}-${activeIndex}`}
                        style={{
                          animationPlayState: isPaused ? 'paused' : 'running',
                        }}
                        className="animate-hero-progress absolute inset-0 bg-ink"
                      />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
