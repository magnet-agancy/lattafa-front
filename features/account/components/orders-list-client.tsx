'use client';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { OrderStatusBadge } from '@/features/account/components/order-status-badge';
import type { AccountOrder } from '@/features/account/data/mock-account';
import { formatNumberFa, toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | 'active' | 'delivered' | 'cancelled';

const FILTER_TABS: Array<{ id: FilterTab; labelFa: string }> = [
  { id: 'all', labelFa: 'همه' },
  { id: 'active', labelFa: 'جاری' },
  { id: 'delivered', labelFa: 'تحویل‌شده' },
  { id: 'cancelled', labelFa: 'لغوشده' },
];

interface OrdersListClientProps {
  orders: AccountOrder[];
}

export function OrdersListClient({ orders }: OrdersListClientProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  const filtered = orders.filter((order) => {
    if (filter === 'active') {
      return order.status === 'processing' || order.status === 'shipped';
    }
    if (filter === 'delivered') return order.status === 'delivered';
    if (filter === 'cancelled') return order.status === 'cancelled';
    return true;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-ink lg:text-[34px]">
        سفارش‌ها
      </h1>

      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.id)}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
                active
                  ? 'border-ink bg-ink text-cream'
                  : 'border-line bg-cream text-ink-2 hover:border-ink',
              )}
            >
              {tab.labelFa}
            </button>
          );
        })}
      </div>

      <div className="border-t border-ink">
        <div className="hidden grid-cols-[110px_1fr_130px_130px_24px] items-center gap-3 border-b border-line px-3 py-3 text-xs text-muted-foreground sm:grid">
          <span>شماره</span>
          <span>تاریخ</span>
          <span className="text-center">وضعیت</span>
          <span className="text-end">مبلغ (تومان)</span>
          <span />
        </div>

        <div className="divide-y divide-line border-b border-line">
          {filtered.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${encodeURIComponent(order.id)}`}
              className="grid grid-cols-[1fr_auto] items-center gap-3 px-3 py-4 transition-colors hover:bg-sand/60 sm:grid-cols-[110px_1fr_130px_130px_24px]"
            >
              <span
                dir="ltr"
                className="text-end text-xs font-semibold text-ink"
              >
                {toPersianDigits(order.id)}
              </span>

              <span className="text-xs text-muted-foreground">
                {order.dateJalali} · {formatNumberFa(order.itemCount)} کالا
              </span>

              <div className="justify-self-start sm:justify-self-center">
                <OrderStatusBadge
                  status={order.status}
                  labelFa={order.statusLabelFa}
                />
              </div>

              <span className="text-end text-sm font-semibold text-ink">
                {formatNumberFa(order.totalToman)}
              </span>

              <ChevronLeft
                aria-hidden={true}
                className="hidden size-4 text-muted-foreground sm:block"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
