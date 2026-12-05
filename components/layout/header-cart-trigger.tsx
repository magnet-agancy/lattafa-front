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

  if (variant === 'mobile') {
    return (
      <button
        type="button"
        onClick={openMiniCart}
        aria-label={`باز کردن سبد خرید (${formatNumberFa(totalCount)} کالا)`}
        className="inline-flex cursor-pointer items-center gap-1 px-2 py-1.5 text-xs font-medium text-ink transition-colors hover:text-gold-text"
      >
        <ShoppingBag aria-hidden={true} className="size-4" />
        <span className="font-semibold text-gold-text">
          {formatNumberFa(totalCount)}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openMiniCart}
      className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink transition-colors hover:text-gold-text"
    >
      <ShoppingBag aria-hidden={true} className="size-5" />
      <span>({formatNumberFa(totalCount)})</span>
    </button>
  );
}
