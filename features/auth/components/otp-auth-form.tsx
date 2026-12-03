'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import type {
  MobileStepValues,
  PasswordLoginValues,
} from '@/features/auth/schemas';
import {
  mobileStepSchema,
  normalizeIranMobile,
  passwordLoginSchema,
} from '@/features/auth/schemas';
import { toPersianDigits } from '@/lib/format';

const OTP_COOLDOWN_SECONDS = 120;

interface OtpAuthFormProps {
  redirectTo?: string;
}

export function OtpAuthForm({ redirectTo = '/account' }: OtpAuthFormProps) {
  const router = useRouter();

  const [mode, setMode] = useState<'otp' | 'password'>('otp');
  const [step, setStep] = useState<'mobile' | 'verify'>('mobile');
  const [submittedMobile, setSubmittedMobile] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const mobileForm = useForm<MobileStepValues>({
    resolver: zodResolver(mobileStepSchema),
    defaultValues: {
      mobile: '',
      acceptTerms: true,
    },
  });

  const passwordForm = useForm<PasswordLoginValues>({
    resolver: zodResolver(passwordLoginSchema),
    defaultValues: {
      mobile: '',
      password: '',
    },
  });

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [secondsLeft]);

  function handleSendOtp(values: MobileStepValues) {
    const cleanMobile = normalizeIranMobile(values.mobile);
    setSubmittedMobile(cleanMobile);
    setOtpCode('');
    setOtpError(null);
    setStep('verify');
    setSecondsLeft(OTP_COOLDOWN_SECONDS);
    toast('کد تأیید ارسال شد (کد آزمایشی: 12345)');
  }

  function handleVerifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{5}$/.test(otpCode)) {
      setOtpError('لطفاً کد ۵ رقمی پیامک‌شده را کامل وارد کنید');
      return;
    }

    toast('ورود با موفقیت انجام شد');
    router.push(redirectTo);
  }

  function handlePasswordSubmit() {
    toast('ورود با موفقیت انجام شد');
    router.push(redirectTo);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTimer = toPersianDigits(
    `${minutes}:${String(seconds).padStart(2, '0')}`,
  );

  if (mode === 'password') {
    return (
      <form
        onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
        className="space-y-5"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="login-password-mobile"
            className="text-xs font-medium text-ink"
          >
            شماره موبایل
          </label>
          <Input
            id="login-password-mobile"
            dir="ltr"
            inputMode="tel"
            placeholder="09123456789"
            className="h-12 bg-white text-start"
            {...passwordForm.register('mobile')}
          />
          {passwordForm.formState.errors.mobile ? (
            <p className="text-xs text-sale">
              {passwordForm.formState.errors.mobile.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="login-password"
            className="text-xs font-medium text-ink"
          >
            رمز عبور
          </label>
          <Input
            id="login-password"
            type="password"
            className="h-12 bg-white"
            {...passwordForm.register('password')}
          />
          {passwordForm.formState.errors.password ? (
            <p className="text-xs text-sale">
              {passwordForm.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="h-12 w-full cursor-pointer bg-ink text-sm font-medium text-cream transition-colors hover:bg-ink-2"
        >
          ورود به حساب
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setMode('otp')}
            className="cursor-pointer text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
          >
            ورود با کد پیامکی (OTP)
          </button>
        </div>
      </form>
    );
  }

  if (step === 'verify') {
    return (
      <form onSubmit={handleVerifyOtp} className="space-y-6">
        <div className="flex items-center justify-between text-xs text-ink-2">
          <span>
            کد ۵ رقمی به <strong dir="ltr">{toPersianDigits(submittedMobile)}</strong>{' '}
            ارسال شد
          </span>
          <button
            type="button"
            onClick={() => setStep('mobile')}
            className="inline-flex cursor-pointer items-center gap-1 text-gold-text underline underline-offset-4 hover:text-ink"
          >
            <ArrowRight aria-hidden={true} className="size-3.5" />
            <span>اصلاح شماره</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-3" dir="ltr">
          <InputOTP
            maxLength={5}
            value={otpCode}
            autoComplete="one-time-code"
            onChange={(value) => {
              setOtpCode(value);
              setOtpError(null);
            }}
          >
            <InputOTPGroup className="gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  className="size-12 border border-line bg-white text-base font-semibold text-ink"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>

          {otpError ? <p className="text-xs text-sale">{otpError}</p> : null}
        </div>

        <button
          type="submit"
          className="h-12 w-full cursor-pointer bg-ink text-sm font-medium text-cream transition-colors hover:bg-ink-2"
        >
          تأیید و ورود
        </button>

        <div className="text-center text-xs text-muted-foreground">
          {secondsLeft > 0 ? (
            <span>ارسال مجدد کد تا {formattedTimer}</span>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(OTP_COOLDOWN_SECONDS);
                toast('کد تأیید مجدداً ارسال شد (12345)');
              }}
              className="cursor-pointer font-medium text-gold-text underline underline-offset-4 hover:text-ink"
            >
              ارسال مجدد کد تأیید
            </button>
          )}
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={mobileForm.handleSubmit(handleSendOtp)}
      className="space-y-5"
    >
      <div className="space-y-1.5">
        <label htmlFor="login-mobile" className="text-xs font-medium text-ink">
          شماره موبایل
        </label>
        <Input
          id="login-mobile"
          dir="ltr"
          inputMode="tel"
          placeholder="0912 345 6789"
          className="h-12 bg-white text-start"
          {...mobileForm.register('mobile')}
        />
        {mobileForm.formState.errors.mobile ? (
          <p className="text-xs text-sale">
            {mobileForm.formState.errors.mobile.message}
          </p>
        ) : null}
      </div>

      <Controller
        control={mobileForm.control}
        name="acceptTerms"
        render={({ field }) => (
          <div className="space-y-1">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink-2">
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              <span>
                <Link
                  href="/policies/terms"
                  className="text-gold-text underline underline-offset-4"
                >
                  قوانین
                </Link>{' '}
                و{' '}
                <Link
                  href="/policies/privacy"
                  className="text-gold-text underline underline-offset-4"
                >
                  حریم خصوصی
                </Link>{' '}
                لطافه ایران را می‌پذیرم.
              </span>
            </label>
            {mobileForm.formState.errors.acceptTerms ? (
              <p className="text-xs text-sale">
                {mobileForm.formState.errors.acceptTerms.message}
              </p>
            ) : null}
          </div>
        )}
      />

      <button
        type="submit"
        className="h-12 w-full cursor-pointer bg-ink text-sm font-medium text-cream transition-colors hover:bg-ink-2"
      >
        دریافت کد تأیید
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={() => setMode('password')}
          className="cursor-pointer text-xs font-medium text-gold-text underline underline-offset-4 hover:text-ink"
        >
          ورود با رمز عبور
        </button>
      </div>
    </form>
  );
}