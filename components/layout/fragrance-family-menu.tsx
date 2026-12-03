'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import type { FragranceFamily } from '@/types/domain';

interface FragranceFamilyMenuProps {
  families: FragranceFamily[];
}

export function FragranceFamilyMenu({ families }: FragranceFamilyMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center gap-1 py-2 text-[13px] text-ink transition-colors hover:text-gold-text',
          isOpen ? 'text-gold-text' : '',
        )}
      >
        <span>رایحه‌ها</span>
        <ChevronDown
          aria-hidden={true}
          className={cn(
            'size-3.5 transition-transform duration-200',
            isOpen ? 'rotate-180' : '',
          )}
        />
      </button>

      {isOpen ? (
        <div
          id={panelId}
          className="absolute start-0 top-full z-50 w-[640px] border border-line bg-cream p-6 shadow-[var(--shadow-floating)]"
        >
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <p className="text-xs font-medium tracking-[0.08em] text-muted-foreground">
              خرید بر اساس خانواده بویایی (۱۴ گروه)
            </p>
            <Link
              href="/shop"
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
            >
              مشاهده همه عطرها
            </Link>
          </div>

          <ul className="grid grid-cols-3 gap-2">
            {families.map((family) => (
              <li key={family.slug}>
                <Link
                  href={`/shop?family=${encodeURIComponent(family.slug)}`}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center justify-between border border-transparent bg-sand/50 px-3 py-2.5 transition-colors hover:border-line hover:bg-sand"
                >
                  <span className="text-xs font-medium text-ink group-hover:text-gold-text">
                    {family.nameFa}
                  </span>
                  <span
                    dir="ltr"
                    className="font-display text-xs text-muted-foreground italic"
                  >
                    {family.nameEn}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted-foreground">
            <span>مطمئن نیستید کدام رایحه مناسب شماست؟</span>
            <Link
              href="/scent-finder"
              onClick={() => setIsOpen(false)}
              className="font-medium text-ink underline underline-offset-4 hover:text-gold-text"
            >
              شروع عطریاب (۱ دقیقه‌ای)
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
