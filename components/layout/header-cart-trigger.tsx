'use client';

import { ShoppingBag } from 'lucide-react';

import { formatNumberFa } from '@/lib/format';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { useCartStore } from '@/stores/cart-store';
import { useUiStore } from '@/stores/ui-store';

interface HeaderCartTriggerProps {
  variant?: 'desktop' | 'mobile';
}

export function HeaderCartTrigger({
  variant = 'desktop',
}: HeaderCartTriggerProps) {
  const isHydrated = useIsHydrated();
  const items = useCartStore((state) => state.items);
  const openMiniCart = useUiStore((state) => state.openMiniCart);

  const totalCount = isHydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const isMobile = variant === 'mobile';

  return (
    <button
      type="button"
      onClick={openMiniCart}
      aria-label={`باز کردن سبد خرید (${formatNumberFa(totalCount)} کالا)`}
      className="relative inline-flex size-10 cursor-pointer items-center justify-center text-ink transition-colors hover:text-gold-text"
    >
      <ShoppingBag
        aria-hidden={true}
        className={isMobile ? 'size-4' : 'size-5'}
      />

      {totalCount > 0 && (
        <span
          aria-hidden={true}
          className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] leading-none font-semibold text-gold"
        >
          {formatNumberFa(totalCount)}
        </span>
      )}
    </button>
  );
}
