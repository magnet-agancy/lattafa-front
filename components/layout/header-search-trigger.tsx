'use client';

import { Search } from 'lucide-react';

import { useUiStore } from '@/stores/ui-store';

interface HeaderSearchTriggerProps {
  variant?: 'desktop' | 'mobile';
}

export function HeaderSearchTrigger({
  variant = 'desktop',
}: HeaderSearchTriggerProps) {
  const openSearch = useUiStore((state) => state.openSearch);

  if (variant === 'mobile') {
    return (
      <button
        type="button"
        aria-label="جستجوی عطر"
        onClick={openSearch}
        className="inline-flex size-10 items-center justify-center text-ink transition-colors hover:text-gold-text"
      >
        <Search aria-hidden={true} className="size-5" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openSearch}
      className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-gold-text"
    >
      <Search aria-hidden={true} className="size-4" />
      <span>جستجو</span>
      <kbd
        dir="ltr"
        className="ms-1 hidden border border-line bg-sand/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground xl:inline-block"
      >
        /
      </kbd>
    </button>
  );
}
