'use client';

import { Check, Loader2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';
import type { PerfumeProduct } from '@/types/domain';

interface QuickAddButtonProps {
  product: PerfumeProduct;
  className?: string;
}

export function QuickAddButton({ product, className }: QuickAddButtonProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [status, setStatus] = useState<'idle' | 'adding' | 'added'>('idle');

  const defaultVariant = product.variants[0];

  function handleQuickAdd() {
    if (!product.inStock || !defaultVariant || status !== 'idle') {
      return;
    }

    setStatus('adding');

    window.setTimeout(() => {
      addItem({
        productId: product.id,
        variantId: defaultVariant.id,
        slug: product.slug,
        nameEn: product.nameEn,
        nameFa: product.nameFa,
        variantLabelFa: `${defaultVariant.labelFa} · ${defaultVariant.sublabelFa}`,
        priceToman: defaultVariant.priceToman,
        image: product.images.primary,
      });

      setStatus('added');

      toast(`${product.nameFa} به سبد اضافه شد`, {
        action: {
          label: 'مشاهده',
          onClick: () => router.push('/cart'),
        },
      });

      window.setTimeout(() => {
        setStatus('idle');
      }, 900);
    }, 350);
  }

  if (!product.inStock) {
    return (
      <button
        type="button"
        disabled={true}
        className={cn(
          'w-full border border-line bg-cream/95 px-4 py-2.5 text-xs font-medium text-muted-foreground',
          className,
        )}
      >
        ناموجود · خبرم کن
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleQuickAdd}
      disabled={status !== 'idle'}
      className={cn(
        'inline-flex w-full items-center justify-center gap-1.5 border border-ink bg-cream/95 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream',
        className,
      )}
    >
      {status === 'adding' ? (
        <>
          <Loader2 aria-hidden={true} className="size-3.5 animate-spin" />
          <span>در حال افزودن</span>
        </>
      ) : status === 'added' ? (
        <>
          <Check aria-hidden={true} className="size-3.5 text-success" />
          <span>اضافه شد</span>
        </>
      ) : (
        <>
          <Plus aria-hidden={true} className="size-3.5" />
          <span>افزودن سریع</span>
        </>
      )}
    </button>
  );
}
