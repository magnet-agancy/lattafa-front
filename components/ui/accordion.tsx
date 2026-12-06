'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';

import { cn } from '@/lib/utils';

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col', className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-b border-line', className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 cursor-pointer items-center justify-between gap-4 py-5 text-start text-sm font-semibold text-ink transition-colors outline-none hover:text-gold-text focus-visible:text-gold-text disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        {...props}
      >
        <span>{children}</span>

        {/* Simple + / − indicator */}
        <span
          aria-hidden={true}
          className="relative flex size-4 shrink-0 items-center justify-center text-ink"
        >
          <span className="h-[1.5px] w-3 bg-current" />
          <span className="absolute h-3 w-[1.5px] bg-current transition-transform duration-200 ease-out group-data-[panel-open]:scale-y-0 group-data-[panel-open]:opacity-0 group-data-[state=open]:scale-y-0 group-data-[state=open]:opacity-0" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm transition-[height,opacity] duration-200 ease-out data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0"
      {...props}
    >
      <div className={cn('pb-6 leading-8 text-ink-2', className)}>
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
