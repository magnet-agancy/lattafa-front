'use client';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { OrderStatusPill } from '@/features/account/components/order-status-pill';
import type { OrderStatus } from '@/features/account/data/mock-account';
import { MOCK_ACCOUNT_ORDERS } from '@/features/account/data/mock-account';
import { formatNumberFa, toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | 'active' | 'delivered' | 'cancelled';

const ORDER_FILTERS: Array<{ id: FilterTab; labelFa: string }> = [
  { id: 'all', labelFa: 'همه' },
  { id: 'active', labelFa: 'جاری' },
  { id: 'delivered', labelFa: 'تحویل‌شده' },
  { id: 'cancelled', labelFa: 'لغوشده' },
];

function matchesTab(status: OrderStatus, tab: FilterTab): boolean {
  if (tab === 'all') return true;
  if (tab === 'active') return status === 'processing' || status === 'shipped';
  return status === tab;
}

export default function AccountOrdersPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filteredOrders = MOCK_ACCOUNT_ORDERS.filter((order) =>
    matchesTab(order.status, activeTab),
  );

  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
          سفارش‌ها
        </h1>

        <div className="flex flex-wrap gap-2">
          {ORDER_FILTERS.map((tab) => {
            const isSelected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink-2 hover:border-ink',
                )}
              >
                {tab.labelFa}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Header */}
      <div className="border-t border-ink">
        <div className="hidden grid-cols-[120px_1fr_140px_130px_24px] items-center gap-4 border-b border-line px-2 py-3 text-xs text-muted-foreground sm:grid">
          <span>شماره</span>
          <span>تاریخ</span>
          <span>وضعیت</span>
          <span className="text-end">مبلغ (تومان)</span>
          <span />
        </div>

        {filteredOrders.length === 0 ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            سفارشی در این وضعیت ثبت نشده است.
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {filteredOrders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/account/orders/${encodeURIComponent(order.id)}`}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 px-2 py-4 transition-colors hover:bg-sand/60 sm:grid-cols-[120px_1fr_140px_130px_24px]"
                >
                  <span
                    dir="ltr"
                    className="text-start text-sm font-semibold text-ink"
                  >
                    {toPersianDigits(order.id)}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {order.dateJalali} · {formatNumberFa(order.itemCount)} کالا
                  </span>

                  <div>
                    <OrderStatusPill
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
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
