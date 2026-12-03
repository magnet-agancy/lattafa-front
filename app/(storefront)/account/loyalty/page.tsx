'use client';

import { toast } from 'sonner';

import {
  MOCK_LOYALTY_COUPONS,
  MOCK_USER_PROFILE,
} from '@/features/account/data/mock-account';
import { formatNumberFa } from '@/lib/format';

export default function AccountLoyaltyPage() {
  const remainingPoints = Math.max(
    0,
    MOCK_USER_PROFILE.nextTierPoints - MOCK_USER_PROFILE.points,
  );
  const progressPercent = Math.min(
    100,
    Math.round(
      (MOCK_USER_PROFILE.points / MOCK_USER_PROFILE.nextTierPoints) * 100,
    ),
  );

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      toast(`کد تخفیف ${code} کپی شد`);
    } catch {
      toast('کپی کد ممکن نشد');
    }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        امتیاز و کدهای تخفیف
      </h1>

      {/* Dark Noir Tier Card */}
      <section className="flex flex-col justify-between gap-8 bg-noir p-8 text-noir-text sm:flex-row sm:items-end lg:p-10">
        <div className="space-y-2">
          <p className="text-xs font-medium text-gold">
            {MOCK_USER_PROFILE.tierLabelFa}
          </p>
          <p
            dir="ltr"
            className="text-start font-display text-5xl font-normal text-noir-text sm:text-6xl"
          >
            {MOCK_USER_PROFILE.points.toLocaleString('en-US')}
          </p>
          <p className="text-xs text-noir-text/65">
            {formatNumberFa(remainingPoints)} امتیاز تا{' '}
            {MOCK_USER_PROFILE.nextTierNameFa}
          </p>
        </div>

        <div className="w-full max-w-xs space-y-2">
          <div className="h-[3px] w-full bg-noir-text/20">
            <div
              className="h-full bg-gold transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Dashed Coupon Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {MOCK_LOYALTY_COUPONS.map((coupon) => (
          <div
            key={coupon.code}
            className="flex items-center justify-between gap-4 border border-dashed border-gold-text/55 bg-cream p-6"
          >
            <div className="space-y-1.5">
              <p
                dir="ltr"
                className="text-start font-display text-2xl tracking-wider text-ink"
              >
                {coupon.code}
              </p>
              <p className="text-xs text-muted-foreground">
                {coupon.descriptionFa}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyCode(coupon.code)}
              className="cursor-pointer text-xs font-medium text-gold-text hover:text-ink"
            >
              کپی
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
