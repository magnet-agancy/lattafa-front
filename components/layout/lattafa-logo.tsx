import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

interface LattafaLogoProps {
  compact?: boolean;
  className?: string;
}

export function LattafaLogo({
  compact = false,
  className,
}: LattafaLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex shrink-0 items-center justify-center transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-gold-text',
        className,
      )}
    >
      <Image
        src="/images/brand/lattafa-logo.svg"
        alt="لطافه ایران"
        width={393}
        height={519}
        priority={true}
        unoptimized={true}
        className={cn(
          'w-auto object-contain',
          compact ? 'h-7 sm:h-8' : 'h-9 lg:h-11',
        )}
      />
    </Link>
  );
}
