'use client';

import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

import { toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';

export interface OrderTimelineStep {
  id: string;
  titleFa: string;
  subtitleFa: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface OrderTimelineProps {
  orderId: string;
  statusLabelFa: string;
  summaryFa: string;
  trackingCode?: string;
  steps: OrderTimelineStep[];
}

export function OrderTimeline({
  orderId,
  statusLabelFa,
  summaryFa,
  trackingCode,
  steps,
}: OrderTimelineProps) {
  async function handleCopyTracking() {
    if (!trackingCode) {
      return;
    }

    try {
      await navigator.clipboard.writeText(trackingCode);
      toast('کد رهگیری کپی شد');
    } catch {
      toast('کپی کد رهگیری ممکن نشد');
    }
  }

  return (
    <div className="space-y-6 border border-line bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-ink">
              سفارش <span dir="ltr">{toPersianDigits(orderId)}</span>
            </h2>
            <span className="bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink">
              {statusLabelFa}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{summaryFa}</p>
        </div>

        {trackingCode ? (
          <div className="flex items-center gap-2 border border-line bg-cream px-3 py-1.5 text-xs">
            <span className="text-muted-foreground">کد رهگیری تیپاکس:</span>
            <strong dir="ltr" className="font-mono text-ink">
              {trackingCode}
            </strong>
            <button
              type="button"
              onClick={() => void handleCopyTracking()}
              className="inline-flex cursor-pointer items-center gap-1 text-gold-text underline underline-offset-4 hover:text-ink"
            >
              <Copy aria-hidden={true} className="size-3" />
              <span>کپی</span>
            </button>
          </div>
        ) : null}
      </div>

      <ol className="space-y-0">
        {steps.map((step, index) => {
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className="flex items-stretch gap-4">
              {/* Node + Connector Column */}
              <div className="flex flex-col items-center">
                <span
                  aria-hidden={true}
                  className={cn(
                    'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border',
                    isCompleted
                      ? 'border-ink bg-ink text-cream'
                      : isCurrent
                        ? 'border-gold-text bg-cream text-gold-text ring-2 ring-gold/30'
                        : 'border-line bg-cream text-muted-foreground',
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-3.5" />
                  ) : (
                    <span
                      className={cn(
                        'size-2 rounded-full',
                        isCurrent ? 'bg-gold-text' : 'bg-line',
                      )}
                    />
                  )}
                </span>

                {!isLast ? (
                  <span
                    aria-hidden={true}
                    className={cn(
                      'my-1 w-px flex-1 min-h-7',
                      isCompleted ? 'bg-ink' : 'bg-line',
                    )}
                  />
                ) : null}
              </div>

              {/* Step Copy */}
              <div className={cn('space-y-0.5', isLast ? 'pb-0' : 'pb-6')}>
                <p
                  className={cn(
                    'text-sm',
                    isCompleted || isCurrent
                      ? 'font-semibold text-ink'
                      : 'text-muted-foreground',
                  )}
                >
                  {step.titleFa}
                </p>
                <p className="text-xs text-muted-foreground">
                  {step.subtitleFa}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
