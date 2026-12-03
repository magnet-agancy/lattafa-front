import type { Metadata } from 'next';
import Link from 'next/link';

import { LattafaLogo } from '@/components/layout/lattafa-logo';
import { OtpAuthForm } from '@/features/auth/components/otp-auth-form';

export const metadata: Metadata = {
  title: 'ورود یا ثبت‌نام',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-[440px] space-y-8 border border-line bg-white p-8 shadow-[var(--shadow-floating)]">
        <div className="flex flex-col items-center space-y-5 text-center">
          <LattafaLogo />

          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold text-ink">ورود یا ثبت‌نام</h1>
            <p className="text-xs leading-6 text-muted-foreground">
              شماره موبایل خود را وارد کنید تا کد تأیید برایتان پیامک شود. سبد
              خرید شما حفظ می‌شود.
            </p>
          </div>
        </div>

        <OtpAuthForm />

        <div className="border-t border-line pt-4 text-center">
          <Link
            href="/"
            className="text-xs text-muted-foreground hover:text-ink"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
