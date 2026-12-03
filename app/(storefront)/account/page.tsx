import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

import { OrderStatusPill } from '@/features/account/components/order-status-pill';
import {
  MOCK_ACCOUNT_ORDERS,
  MOCK_USER_PROFILE,
} from '@/features/account/data/mock-account';
import { formatNumberFa, toPersianDigits } from '@/lib/format';

export default function AccountOverviewPage() {
  const activeOrdersCount = MOCK_ACCOUNT_ORDERS.filter(
    (order) => order.status === 'processing' || order.status === 'shipped',
  ).length;

  const recentOrders = MOCK_ACCOUNT_ORDERS.slice(0, 3);

  return (
    <div className="space-y-12">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        سلام {MOCK_USER_PROFILE.firstName}
      </h1>

      {/* 3 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col justify-between gap-6 border border-line/60 bg-white p-6">
          <p className="text-xs text-muted-foreground">سفارش‌های جاری</p>
          <p
            dir="ltr"
            className="text-start font-display text-4xl font-normal text-ink lg:text-5xl"
          >
            {activeOrdersCount}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 border border-line/60 bg-white p-6">
          <p className="text-xs text-muted-foreground">امتیاز باشگاه</p>
          <p
            dir="ltr"
            className="text-start font-display text-4xl font-normal text-ink lg:text-5xl"
          >
            {MOCK_USER_PROFILE.points.toLocaleString('en-US')}
          </p>
        </div>

        <Link
          href="/account/loyalty"
          className="flex flex-col justify-between gap-5 bg-noir p-6 text-noir-text transition-opacity hover:opacity-95"
        >
          <p className="text-xs text-gold">کد تخفیف تولد</p>
          <p
            dir="ltr"
            className="text-start font-display text-3xl tracking-wider text-noir-text lg:text-4xl"
          >
            {MOCK_USER_PROFILE.birthdayCoupon.code}
          </p>
          <p className="text-[11px] text-noir-text/65">
            {MOCK_USER_PROFILE.birthdayCoupon.subtitleFa}
          </p>
        </Link>
      </div>

      {/* Latest Orders */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold text-ink">آخرین سفارش‌ها</h2>
          <Link
            href="/account/orders"
            className="text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
          >
            همه سفارش‌ها
          </Link>
        </div>

        <ul className="divide-y divide-line border-t border-ink">
          {recentOrders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/account/orders/${encodeURIComponent(order.id)}`}
                className="grid grid-cols-[1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-sand/50 sm:grid-cols-[120px_1fr_140px_120px_24px] sm:px-2"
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

                <div className="sm:justify-self-start">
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
      </section>
    </div>
  );
}
