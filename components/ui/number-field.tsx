'use client';

import { NumberField as NumberFieldPrimitive } from '@base-ui/react/number-field';
import { Minus, Plus } from 'lucide-react';

import { toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';

interface QuantityStepperProps {
  value: number;
  onValueChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function QuantityStepper({
  value,
  onValueChange,
  min = 1,
  max = 10,
  size = 'md',
  disabled = false,
  ariaLabel = 'تعداد',
  className,
}: QuantityStepperProps) {
  const isSmall = size === 'sm';

  return (
    <NumberFieldPrimitive.Root
      value={value}
      min={min}
      max={max}
      disabled={disabled}
      onValueChange={(nextValue) => {
        if (typeof nextValue === 'number' && Number.isFinite(nextValue)) {
          onValueChange(Math.min(max, Math.max(min, nextValue)));
        }
      }}
      className={cn('inline-flex shrink-0', className)}
    >
      <NumberFieldPrimitive.Group
        aria-label={ariaLabel}
        className={cn(
          'inline-flex w-auto shrink-0 items-center border border-line bg-cream',
          isSmall ? 'h-9' : 'h-12',
        )}
      >
        <NumberFieldPrimitive.Increment
          aria-label="افزایش تعداد"
          className={cn(
            'inline-flex h-full shrink-0 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40',
            isSmall ? 'w-8' : 'w-10',
          )}
        >
          <Plus aria-hidden={true} className="size-3.5" />
        </NumberFieldPrimitive.Increment>

        <div
          className={cn(
            'relative flex h-full shrink-0 items-center justify-center border-x border-line/70 px-2',
            isSmall ? 'min-w-9' : 'min-w-11',
          )}
        >
          <NumberFieldPrimitive.Input
            aria-label={ariaLabel}
            className="sr-only"
          />
          <span
            aria-hidden={true}
            className={cn(
              'font-medium text-ink tabular-nums select-none',
              isSmall ? 'text-xs' : 'text-sm',
            )}
          >
            {toPersianDigits(value)}
          </span>
        </div>

        <NumberFieldPrimitive.Decrement
          aria-label="کاهش تعداد"
          className={cn(
            'inline-flex h-full shrink-0 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40',
            isSmall ? 'w-8' : 'w-10',
          )}
        >
          <Minus aria-hidden={true} className="size-3.5" />
        </NumberFieldPrimitive.Decrement>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  );
}