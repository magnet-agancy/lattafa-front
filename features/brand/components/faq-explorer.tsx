'use client';

import { MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { normalizeSearchText } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { FaqCategory, FaqItem } from '@/types/domain';

interface FaqExplorerProps {
  categories: FaqCategory[];
  items: FaqItem[];
}

export function FaqExplorer({ categories, items }: FaqExplorerProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const normalizedQuery = normalizeSearchText(query);

  const visibleItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      normalizeSearchText(item.questionFa).includes(normalizedQuery) ||
      normalizeSearchText(item.answerFa).includes(normalizedQuery)
    );
  });

  return (
    <div className="space-y-8">
      {/* Search + Category Pills */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search
            aria-hidden={true}
            className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو در سؤالات (مثلاً مرجوعی، اصالت، تیپاکس)..."
            className="h-12 bg-white ps-10 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
              selectedCategory === 'all'
                ? 'border-ink bg-ink text-cream'
                : 'border-line bg-cream text-ink-2 hover:border-ink',
            )}
          >
            همه
          </button>

          {categories.map((category) => {
            const isSelected = selectedCategory === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category.slug)}
                className={cn(
                  'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2 hover:border-ink',
                )}
              >
                {category.labelFa}
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions Accordion */}
      {visibleItems.length === 0 ? (
        <div className="border border-line bg-white p-8 text-center text-sm text-ink-2">
          سؤالی با این عبارت پیدا نشد. می‌توانید مستقیماً با پشتیبانی در تماس
          باشید.
        </div>
      ) : (
        <Accordion
          defaultValue={visibleItems[0] ? [visibleItems[0].id] : []}
          className="divide-y divide-line border-y border-line bg-white px-6"
        >
          {visibleItems.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-none"
            >
              <AccordionTrigger className="py-5 text-start text-sm font-semibold text-ink hover:text-gold-text hover:no-underline">
                {item.questionFa}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-8 text-ink-2">
                {item.answerFa}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      {/* WhatsApp Fallback Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-sand/50 p-6">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-ink">
            پاسخ را پیدا نکردید؟
          </h2>
          <p className="text-xs text-ink-2">
            شنبه تا پنجشنبه ساعت ۹ تا ۱۸ پاسخ‌گوی شما هستیم.
          </p>
        </div>

        <a
          href="https://wa.me/989020000000"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
        >
          <MessageCircle aria-hidden={true} className="size-4" />
          <span>پیام در واتساپ</span>
        </a>
      </div>
    </div>
  );
}
