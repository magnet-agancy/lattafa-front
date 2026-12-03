'use client';

import { AlertTriangle, CheckCircle2, QrCode, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Input } from '@/components/ui/input';

interface VerifiedBottle {
  code: string;
  productSlug: string;
  productNameFa: string;
  productNameEn: string;
  ircCode: string;
  batchCode: string;
  importDateJalali: string;
}

const VALID_CODES: Record<string, VerifiedBottle> = {
  'LT-7K2Q-9XPA': {
    code: 'LT-7K2Q-9XPA',
    productSlug: 'khamrah',
    productNameFa: 'خمره ۱۰۰ میل ادو پرفیوم',
    productNameEn: 'Lattafa Khamrah EDP 100ml',
    ircCode: '4829103847291',
    batchCode: 'LTF-2026-08B',
    importDateJalali: 'مهر ۱۴۰۵',
  },
  'LT-9M4P-2KLA': {
    code: 'LT-9M4P-2KLA',
    productSlug: 'yara',
    productNameFa: 'یارا ۱۰۰ میل ادو پرفیوم',
    productNameEn: 'Lattafa Yara EDP 100ml',
    ircCode: '4829103847402',
    batchCode: 'LTF-2026-09A',
    importDateJalali: 'آبان ۱۴۰۵',
  },
};

export function AuthenticityVerifier() {
  const [codeInput, setCodeInput] = useState('LT-7K2Q-9XPA');
  const [result, setResult] = useState<
    | { status: 'idle' }
    | { status: 'valid'; bottle: VerifiedBottle }
    | { status: 'invalid'; checkedCode: string }
  >({ status: 'idle' });

  function runCheck(rawCode: string) {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return;
    }

    const match = VALID_CODES[normalized];
    if (match) {
      setResult({ status: 'valid', bottle: match });
    } else {
      setResult({ status: 'invalid', checkedCode: normalized });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCheck(codeInput);
  }

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div className="space-y-6 border border-line bg-white p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
              اصالت تضمین‌شده
            </p>
            <h1 className="text-2xl font-semibold text-ink sm:text-[32px]">
              استعلام اصالت
            </h1>
            <p className="text-sm leading-7 text-ink-2">
              QR روی برچسب جعبه را اسکن کنید یا کد یکتای هولوگرام را وارد
              نمایید.
            </p>
          </div>

          <div className="flex size-12 shrink-0 items-center justify-center border border-line bg-sand/60 text-ink">
            <QrCode aria-hidden={true} className="size-6 stroke-[1.5]" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="authenticity-code"
              className="text-xs font-medium text-ink"
            >
              کد یکتای اصالت
            </label>
            <Input
              id="authenticity-code"
              dir="ltr"
              value={codeInput}
              onChange={(event) => setCodeInput(event.target.value)}
              placeholder="LT-7K2Q-9XPA"
              required={true}
              className="h-12 bg-cream text-center font-mono text-sm tracking-widest uppercase"
            />
          </div>

          <button
            type="submit"
            className="h-12 w-full cursor-pointer bg-ink text-sm font-medium text-cream transition-colors hover:bg-ink-2"
          >
            استعلام
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs">
          <p className="text-muted-foreground">
            کد زیر لایه نقره‌ای برچسب هولوگرام، کنار بارکد جعبه است.
          </p>
          <button
            type="button"
            onClick={() => {
              setCodeInput('LT-0000-FAKE');
              runCheck('LT-0000-FAKE');
            }}
            className="cursor-pointer text-gold-text underline underline-offset-4 hover:text-ink"
          >
            نمایش حالت نامعتبر (نمونه)
          </button>
        </div>
      </div>

      {/* Valid Result */}
      {result.status === 'valid' ? (
        <div
          role="status"
          className="space-y-5 border border-success/40 bg-white p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              aria-hidden={true}
              className="mt-0.5 size-6 shrink-0 text-success"
            />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-success">
                اصالت این محصول تأیید شد
              </h2>
              <p className="text-xs leading-6 text-ink-2">
                این کد در سامانه رسمی نمایندگی لطافه ایران ثبت شده و کالا از
                مسیر رسمی وارد کشور شده است.
              </p>
            </div>
          </div>

          <dl className="grid gap-3 border-t border-line pt-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">محصول</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {result.bottle.productNameFa}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">
                کد IRC سازمان غذا و دارو
              </dt>
              <dd dir="ltr" className="mt-0.5 text-start font-mono text-ink">
                {result.bottle.ircCode}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">بچ‌کد تولید</dt>
              <dd dir="ltr" className="mt-0.5 text-start font-mono text-ink">
                {result.bottle.batchCode}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">تاریخ ترخیص رسمی</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {result.bottle.importDateJalali}
              </dd>
            </div>
          </dl>

          <div className="flex items-center justify-between border-t border-line pt-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <ShieldCheck
                aria-hidden={true}
                className="size-4 text-gold-text"
              />
              <span>اولین استعلام ثبت‌شده برای این کد</span>
            </span>

            <Link
              href={`/perfumes/${result.bottle.productSlug}`}
              className="font-medium text-ink underline underline-offset-4 hover:text-gold-text"
            >
              مشاهده صفحه محصول
            </Link>
          </div>
        </div>
      ) : null}

      {/* Invalid Result */}
      {result.status === 'invalid' ? (
        <div
          role="alert"
          className="space-y-4 border border-sale/40 bg-white p-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              aria-hidden={true}
              className="mt-0.5 size-6 shrink-0 text-sale"
            />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-sale">
                کد «{result.checkedCode}» در سامانه پیدا نشد
              </h2>
              <p className="text-xs leading-6 text-ink-2">
                لطفاً حروف انگلیسی و خط تیره را با دقت بررسی کنید. اگر محصول را
                از فروشگاه دیگری تهیه کرده‌اید و کد تأیید نمی‌شود، پیش از باز
                کردن پلمب با پشتیبانی لطافه ایران تماس بگیرید.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              className="bg-ink px-5 py-2.5 text-xs font-medium text-cream hover:bg-ink-2"
            >
              گزارش به پشتیبانی
            </Link>
            <button
              type="button"
              onClick={() => {
                setCodeInput('LT-7K2Q-9XPA');
                setResult({ status: 'idle' });
              }}
              className="cursor-pointer border border-line px-5 py-2.5 text-xs text-ink hover:border-ink"
            >
              تست با کد معتبر نمونه
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
