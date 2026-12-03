'use client';

import Image from 'next/image';
import { useState } from 'react';

import { cn } from '@/lib/utils';

interface AtelierImageProps {
  src: string;
  alt: string;
  placeholderLabel: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function AtelierImage({
  src,
  alt,
  placeholderLabel,
  sizes,
  priority = false,
  className,
}: AtelierImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full items-center justify-center bg-sand text-center',
          'bg-[repeating-linear-gradient(-45deg,#efeae1,#efeae1_14px,#e6dfd3_14px,#e6dfd3_28px)]',
          className,
        )}
      >
        <span
          dir="ltr"
          className="px-3 font-mono text-[11px] tracking-wide text-muted-foreground"
        >
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={true}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={cn('object-cover', className)}
    />
  );
}
