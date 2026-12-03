'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';

import { cn } from '@/lib/utils';

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-line bg-sand p-0.5 transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-gold-text/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
        'data-[checked]:border-ink data-[checked]:bg-ink',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none block size-3.5 rounded-full bg-ink shadow-xs transition-transform duration-200',
          'data-[checked]:bg-cream',
          'ltr:translate-x-0 ltr:data-[checked]:translate-x-4',
          'rtl:translate-x-0 rtl:data-[checked]:-translate-x-4',
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
