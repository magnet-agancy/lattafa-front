'use client';

import { Heart } from 'lucide-react';
import { toast } from 'sonner';

import { useIsHydrated } from '@/lib/use-is-hydrated';
import { cn } from '@/lib/utils';
import { useWishlistStore } from '@/stores/wishlist-store';

interface WishlistToggleButtonProps {
  slug: string;
  nameFa: string;
  className?: string;
}

export function WishlistToggleButton({
  slug,
  nameFa,
  className,
}: WishlistToggleButtonProps) {
  const isHydrated = useIsHydrated();
  const slugs = useWishlistStore((state) => state.slugs);
  const toggleSlug = useWishlistStore((state) => state.toggleSlug);

  const isLiked = isHydrated && slugs.includes(slug);

  function handleToggle() {
    const added = toggleSlug(slug);
    toast(
      added
        ? `${nameFa} به علاقه‌مندی‌ها اضافه شد`
        : `${nameFa} از علاقه‌مندی‌ها حذف شد`,
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isLiked}
      aria-label={
        isLiked
          ? `حذف ${nameFa} از علاقه‌مندی‌ها`
          : `افزودن ${nameFa} به علاقه‌مندی‌ها`
      }
      onClick={handleToggle}
      className={cn(
        'inline-flex size-9 cursor-pointer items-center justify-center text-ink transition-transform hover:scale-110',
        className,
      )}
    >
      <Heart
        aria-hidden={true}
        className={cn(
          'size-4 transition-colors',
          isLiked ? 'fill-ink text-ink' : 'text-ink/85 hover:text-ink',
        )}
      />
    </button>
  );
}
