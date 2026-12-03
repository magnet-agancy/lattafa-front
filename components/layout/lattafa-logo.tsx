import Link from 'next/link';

import { cn } from '@/lib/utils';

interface LattafaLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function LattafaLogo({
  tone = 'light',
  compact = false,
  className,
}: LattafaLogoProps) {
  const isDarkSurface = tone === 'dark';

  return (
    <Link
      href="/"
      aria-label="صفحه اصلی لطافه ایران"
      className={cn(
        'group inline-flex flex-col items-center justify-center text-center focus-visible:outline-2 focus-visible:outline-offset-4',
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <svg
          width={compact ? 14 : 18}
          height={compact ? 14 : 18}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden={true}
          className={cn(
            'shrink-0 transition-transform duration-500 ease-[var(--ease-atelier)] group-hover:rotate-45',
            isDarkSurface ? 'text-gold' : 'text-gold-text',
          )}
        >
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            transform="rotate(45 12 2.5)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="12"
            y="6.8"
            width="7.3"
            height="7.3"
            transform="rotate(45 12 6.8)"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>

        <span
          className={cn(
            'text-[11px] font-medium tracking-wide',
            isDarkSurface ? 'text-gold' : 'text-gold-text',
          )}
        >
          لطافة
        </span>
      </div>

      <span
        dir="ltr"
        className={cn(
          'font-display leading-none font-medium tracking-[0.26em] uppercase',
          compact ? 'mt-0.5 text-base' : 'mt-1 text-xl lg:text-2xl',
          isDarkSurface ? 'text-noir-text' : 'text-ink',
        )}
      >
        LATTAFA
      </span>

      {compact === false ? (
        <span
          className={cn(
            'mt-0.5 text-[10px] tracking-[0.15em]',
            isDarkSurface ? 'text-noir-text/60' : 'text-muted-foreground',
          )}
        >
          ایران
        </span>
      ) : null}
    </Link>
  );
}
