'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import type { AccountNotification } from '@/features/account/data/mock-account';
import { MOCK_NOTIFICATIONS } from '@/features/account/data/mock-account';
import { cn } from '@/lib/utils';

export default function AccountNotificationsPage() {
  const [notifications, setNotifications] =
    useState<AccountNotification[]>(MOCK_NOTIFICATIONS);
  const [prefs, setPrefs] = useState({
    orderSms: true,
    restockAlert: true,
    promoOffers: false,
  });

  function markAsRead(id: string) {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  }

  function togglePref(key: keyof typeof prefs) {
    setPrefs((prev) => {
      const next = !prev[key];
      toast(next ? 'اطلاع‌رسانی فعال شد' : 'اطلاع‌رسانی غیرفعال شد');
      return { ...prev, [key]: next };
    });
  }

  const prefRows: Array<{ key: keyof typeof prefs; labelFa: string }> = [
    { key: 'orderSms', labelFa: 'پیامک وضعیت سفارش' },
    { key: 'restockAlert', labelFa: 'موجود شدن علاقه‌مندی‌ها' },
    { key: 'promoOffers', labelFa: 'پیشنهادها و تخفیف‌ها' },
  ];

  return (
    <div className="space-y-12">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        اعلان‌ها
      </h1>

      <ul className="divide-y divide-line border-t border-ink">
        {notifications.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => markAsRead(item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start transition-colors hover:bg-sand/40"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden={true}
                  className={cn(
                    'size-2 shrink-0 rounded-full',
                    item.unread ? 'bg-gold' : 'bg-transparent',
                  )}
                />
                <span
                  className={cn(
                    'text-sm',
                    item.unread ? 'font-semibold text-ink' : 'text-ink-2',
                  )}
                >
                  {item.titleFa}
                </span>
              </span>

              <span className="shrink-0 text-xs text-muted-foreground">
                {item.dateJalali}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Notification Preferences */}
      <section className="max-w-lg space-y-4">
        <h2 className="text-sm font-semibold text-ink">تنظیمات اطلاع‌رسانی</h2>

        <ul className="space-y-3">
          {prefRows.map((row) => {
            const enabled = prefs[row.key];

            return (
              <li
                key={row.key}
                className="flex items-center justify-between gap-4 py-1 text-sm"
              >
                <span className="text-ink-2">{row.labelFa}</span>
                <button
                  type="button"
                  aria-pressed={enabled}
                  onClick={() => togglePref(row.key)}
                  className={cn(
                    'cursor-pointer text-xs font-medium transition-opacity hover:opacity-75',
                    enabled ? 'text-success' : 'text-muted-foreground',
                  )}
                >
                  {enabled ? 'فعال' : 'غیرفعال'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
