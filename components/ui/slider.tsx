'use client';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';

import { cn } from '@/lib/utils';

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const thumbValues = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min];

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none items-center py-2 select-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Control className="flex w-full cursor-pointer items-center py-1">
        <SliderPrimitive.Track className="relative h-[2px] w-full grow bg-line">
          <SliderPrimitive.Indicator className="absolute h-full bg-ink" />
          {thumbValues.map((_, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              className={cn(
                'block size-3.5 rounded-full border-2 border-ink bg-cream transition-transform',
                'hover:scale-110 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-gold-text focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus-visible:outline-none',
              )}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
