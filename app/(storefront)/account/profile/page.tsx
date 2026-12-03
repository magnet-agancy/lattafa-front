'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { Input } from '@/components/ui/input';
import { MOCK_USER_PROFILE } from '@/features/account/data/mock-account';

export default function AccountProfilePage() {
  const [firstName, setFirstName] = useState<string>(
    MOCK_USER_PROFILE.firstName,
  );
  const [lastName, setLastName] = useState<string>(MOCK_USER_PROFILE.lastName);
  const [email, setEmail] = useState<string>(MOCK_USER_PROFILE.email);
  const [birthDate, setBirthDate] = useState<string>(
    MOCK_USER_PROFILE.birthDateJalali,
  );
  const [password, setPassword] = useState('');

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast('اطلاعات حساب کاربری ذخیره شد');
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        اطلاعات حساب
      </h1>

      <form onSubmit={handleSave} className="max-w-3xl space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="profile-first-name"
              className="text-xs font-medium text-ink"
            >
              نام
            </label>
            <Input
              id="profile-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              className="h-12 bg-white text-sm"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-last-name"
              className="text-xs font-medium text-ink"
            >
              نام خانوادگی
            </label>
            <Input
              id="profile-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              className="h-12 bg-white text-sm"
            />
          </div>

          {/* Read-only Mobile with Inline Change Trigger */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-ink">موبایل</span>
            <div className="flex h-12 items-center justify-between border border-line bg-sand px-3.5 text-sm">
              <span dir="ltr" className="text-ink">
                {MOCK_USER_PROFILE.mobileDisplay}
              </span>
              <button
                type="button"
                onClick={() =>
                  toast(
                    'برای تغییر شماره موبایل، کد تأیید به شماره جدید ارسال می‌شود',
                  )
                }
                className="cursor-pointer text-xs font-medium text-gold-text hover:text-ink"
              >
                تغییر
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-email"
              className="text-xs font-medium text-ink"
            >
              ایمیل
            </label>
            <Input
              id="profile-email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 bg-white text-start text-sm"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-birthday"
              className="text-xs font-medium text-ink"
            >
              تاریخ تولد
            </label>
            <Input
              id="profile-birthday"
              value={birthDate}
              onChange={(event) => setBirthDate(event.target.value)}
              className="h-12 bg-white text-sm"
            />
            <p className="text-[11px] text-gold-text">
              برای هدیهٔ تولد، کد تخفیف ۱۵٪ دریافت می‌کنید.
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-password"
              className="text-xs font-medium text-ink"
            >
              رمز عبور (اختیاری)
            </label>
            <Input
              id="profile-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="تعیین رمز عبور"
              className="h-12 bg-white text-sm"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="h-12 cursor-pointer bg-ink px-8 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
          >
            ذخیرهٔ تغییرات
          </button>
        </div>
      </form>
    </div>
  );
}
