'use client';

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import type { ToasterProps } from 'sonner';
import { Toaster as Sonner } from 'sonner';

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      dir="rtl"
      position="bottom-left"
      gap={10}
      offset={{ bottom: 24, left: 24 }}
      mobileOffset={{ bottom: 72, left: 16, right: 16 }}
      icons={{
        success: (
          <CheckCircle2 aria-hidden={true} className="size-4 shrink-0 text-gold" />
        ),
        info: (
          <Info aria-hidden={true} className="size-4 shrink-0 text-gold" />
        ),
        warning: (
          <AlertTriangle
            aria-hidden={true}
            className="size-4 shrink-0 text-gold"
          />
        ),
        error: (
          <AlertCircle aria-hidden={true} className="size-4 shrink-0 text-sale" />
        ),
        loading: (
          <Loader2
            aria-hidden={true}
            className="size-4 shrink-0 animate-spin text-gold"
          />
        ),
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'flex w-full items-center gap-3 border border-gold/30 bg-noir px-4 py-3.5 font-sans text-noir-text shadow-[var(--shadow-floating)] sm:w-[360px]',
          content: 'min-w-0 flex-1 space-y-0.5',
          title: 'text-xs leading-5 font-medium text-noir-text',
          description: 'text-[11px] leading-5 text-noir-text/70',
          actionButton:
            'ms-auto shrink-0 cursor-pointer bg-gold px-3 py-1.5 text-[11px] font-semibold text-ink transition-opacity hover:opacity-90',
          cancelButton:
            'shrink-0 cursor-pointer border border-noir-text/25 px-2.5 py-1.5 text-[11px] text-noir-text/80 hover:border-noir-text/50',
          closeButton:
            'border border-gold/30 bg-noir text-noir-text/70 hover:text-noir-text',
          error: 'border-sale/60',
          success: 'border-gold/45',
        },
      }}
      {...props}
    />
  );
}