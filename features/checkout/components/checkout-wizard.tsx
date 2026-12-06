'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Check, MapPin, Plus, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type {
  NewAddressFormValues,
  SavedAddress,
  ShippingMethodId,
} from '@/features/checkout/schemas';
import { newAddressSchema } from '@/features/checkout/schemas';
import { formatNumberFa, formatToman, toPersianDigits } from '@/lib/format';
import { useIsHydrated } from '@/lib/use-is-hydrated';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';

const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr_home',
    title: 'خانه',
    recipientName: 'سارا احمدی',
    mobile: '09123456789',
    province: 'تهران',
    city: 'تهران',
    street: 'سعادت‌آباد، خیابان سرو غربی',
    unit: 'پلاک ۱۲، واحد ۴',
    postalCode: '1998765432',
  },
  {
    id: 'addr_work',
    title: 'محل کار',
    recipientName: 'سارا احمدی',
    mobile: '09123456789',
    province: 'تهران',
    city: 'تهران',
    street: 'ونک، خیابان ملاصدرا',
    unit: 'پلاک ۸۸، طبقه ۳',
    postalCode: '1991145678',
  },
];

const PROVINCES = [
  'تهران',
  'اصفهان',
  'فارس',
  'خراسان رضوی',
  'آذربایجان شرقی',
  'البرز',
  'مازندران',
  'گیلان',
  'کرمانشاه',
  'ایلام',
];

const STEPS = [
  { num: 1, labelFa: 'آدرس' },
  { num: 2, labelFa: 'روش ارسال' },
  { num: 3, labelFa: 'پرداخت' },
  { num: 4, labelFa: 'بازبینی' },
] as const;

interface CheckoutWizardProps {
  freeShippingThresholdToman: number;
  giftWrapPriceToman: number;
}

export function CheckoutWizard({
  freeShippingThresholdToman,
  giftWrapPriceToman,
}: CheckoutWizardProps) {
  const router = useRouter();
  const isHydrated = useIsHydrated();

  const items = useCartStore((state) => state.items);
  const giftWrap = useCartStore((state) => state.giftWrap);
  const giftNote = useCartStore((state) => state.giftNote);
  const couponCode = useCartStore((state) => state.couponCode);
  const couponPercent = useCartStore((state) => state.couponPercent);
  const clearCart = useCartStore((state) => state.clearCart);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(
    INITIAL_ADDRESSES[0]?.id ?? '',
  );
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethodId>('tipax');
  const [smsMarketingConsent, setSmsMarketingConsent] = useState(true);

  const addressForm = useForm<NewAddressFormValues>({
    resolver: zodResolver(newAddressSchema),
    defaultValues: {
      title: '',
      recipientName: '',
      mobile: '',
      province: 'تهران',
      city: '',
      street: '',
      unit: '',
      postalCode: '',
    },
  });

  const safeItems = isHydrated ? items : [];
  const totalCount = safeItems.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSubtotal = safeItems.reduce(
    (sum, item) => sum + item.priceToman * item.quantity,
    0,
  );
  const discountAmount = Math.round((itemsSubtotal * couponPercent) / 100);
  const giftWrapCost =
    giftWrap && safeItems.length > 0 ? giftWrapPriceToman : 0;

  const isFreeStandardShipping = itemsSubtotal >= freeShippingThresholdToman;

  const shippingOptions: Array<{
    id: ShippingMethodId;
    titleFa: string;
    etaFa: string;
    costToman: number;
    tehranOnly?: boolean;
  }> = [
    {
      id: 'post',
      titleFa: 'پست پیشتاز',
      etaFa: 'تحویل ۳ تا ۵ روز کاری',
      costToman: isFreeStandardShipping ? 0 : 85_000,
    },
    {
      id: 'tipax',
      titleFa: 'تیپاکس',
      etaFa: 'تحویل ۲ تا ۳ روز کاری',
      costToman: isFreeStandardShipping ? 0 : 120_000,
    },
    {
      id: 'tehran_express',
      titleFa: 'پیک فوری · فقط تهران',
      etaFa: 'تحویل همان روز (بازه ۱۸ تا ۲۱)',
      costToman: 150_000,
      tehranOnly: true,
    },
  ];

  const activeAddress =
    addresses.find((address) => address.id === selectedAddressId) ??
    addresses[0];
  const activeShipping =
    shippingOptions.find((option) => option.id === shippingMethod) ??
    shippingOptions[1];

  const shippingCost = activeShipping?.costToman ?? 0;
  const finalPayable = Math.max(
    0,
    itemsSubtotal - discountAmount + giftWrapCost + shippingCost,
  );

  function handleSaveNewAddress(values: NewAddressFormValues) {
    const parsed = newAddressSchema.parse(values);
    const nextSequence =
      addresses.reduce(
        (max, item) => Math.max(max, Number(item.id.replace(/\D/g, '')) || 0),
        0,
      ) + 1;

    const created: SavedAddress = {
      id: `addr_${nextSequence}`,
      ...parsed,
    };

    setAddresses((prev) => [created, ...prev]);
    setSelectedAddressId(created.id);
    setShowNewAddressForm(false);
    addressForm.reset();
    toast('آدرس جدید ثبت و انتخاب شد');
  }

  function handleCompleteOrder(simulateOutcome: 'success' | 'failed') {
    const orderId = `LT-${Math.floor(4800 + Math.random() * 500)}`;

    if (simulateOutcome === 'success') {
      clearCart();
      router.push(
        `/checkout/result?status=success&order=${encodeURIComponent(orderId)}`,
      );
      return;
    }

    // Preserve cart on failed payment per Iran e-commerce spec
    router.push(
      `/checkout/result?status=failed&ref=ZP-81920374&order=${encodeURIComponent(orderId)}`,
    );
  }

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-16">
        <div className="h-96 animate-pulse bg-sand" />
      </div>
    );
  }

  if (safeItems.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="space-y-4 border border-line bg-white p-8">
          <h1 className="text-xl font-semibold text-ink">
            سبد خرید شما خالی است
          </h1>
          <p className="text-xs leading-6 text-muted-foreground">
            برای ادامه تسویه حساب، ابتدا حداقل یک عطر به سبد خود اضافه کنید.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-ink px-8 py-3 text-xs font-medium text-cream hover:bg-ink-2"
          >
            رفتن به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-8 sm:px-6 lg:px-16 lg:py-12">
      {/* 4-Step Progress Bar with Connecting Lines */}
      <nav aria-label="مراحل تسویه حساب">
        <ol className="mx-auto flex max-w-2xl items-center border-b border-line pb-6">
          {STEPS.map((item, index) => {
            const isCompleted = step > item.num;
            const isCurrent = step === item.num;
            const isLast = index === STEPS.length - 1;

            return (
              <li
                key={item.num}
                className={cn(
                  'flex items-center',
                  isLast ? 'shrink-0' : 'flex-1',
                )}
              >
                <button
                  type="button"
                  disabled={item.num > step}
                  onClick={() => {
                    if (item.num < step) {
                      setStep(item.num);
                    }
                  }}
                  className={cn(
                    'flex shrink-0 items-center gap-2 text-xs transition-colors',
                    item.num <= step ? 'cursor-pointer' : 'cursor-default',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-7 items-center justify-center rounded-full border text-xs font-medium',
                      isCurrent
                        ? 'border-ink bg-ink text-cream'
                        : isCompleted
                          ? 'border-ink bg-sand text-ink'
                          : 'border-line bg-cream text-muted-foreground',
                    )}
                  >
                    {isCompleted ? (
                      <Check aria-hidden={true} className="size-3.5" />
                    ) : (
                      formatNumberFa(item.num)
                    )}
                  </span>
                  <span
                    className={cn(
                      'hidden whitespace-nowrap sm:inline',
                      isCurrent
                        ? 'font-semibold text-ink'
                        : 'text-muted-foreground',
                    )}
                  >
                    {item.labelFa}
                  </span>
                </button>

                {!isLast ? (
                  <span
                    aria-hidden={true}
                    className={cn(
                      'mx-2 h-px flex-1 sm:mx-4',
                      isCompleted ? 'bg-ink' : 'bg-line',
                    )}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main Step Pane */}
        <div className="space-y-8 lg:col-span-8">
          {/* STEP 1: ADDRESS */}
          {step === 1 ? (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-ink">آدرس تحویل</h1>
                <span className="text-xs text-muted-foreground">۱ از ۴</span>
              </div>

              <RadioGroup
                value={selectedAddressId}
                onValueChange={setSelectedAddressId}
                className="grid gap-4 sm:grid-cols-2"
              >
                {addresses.map((addr) => {
                  const isSelected = addr.id === selectedAddressId;

                  return (
                    <label
                      key={addr.id}
                      className={cn(
                        'flex cursor-pointer flex-col justify-between gap-3 border p-5 transition-colors',
                        isSelected
                          ? 'border-ink bg-white'
                          : 'border-line bg-cream hover:border-ink/60',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink">
                          {addr.title}
                        </span>
                        <RadioGroupItem value={addr.id} />
                      </div>

                      <p className="text-xs leading-6 text-ink-2">
                        {addr.province}، {addr.city}، {addr.street}، {addr.unit}
                      </p>

                      <p className="text-[11px] text-muted-foreground">
                        {addr.recipientName} · {toPersianDigits(addr.mobile)} ·
                        کد پستی {toPersianDigits(addr.postalCode)}
                      </p>
                    </label>
                  );
                })}
              </RadioGroup>

              {/* Add New Address Toggle */}
              {!showNewAddressForm ? (
                <button
                  type="button"
                  onClick={() => setShowNewAddressForm(true)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-dashed border-line bg-cream py-4 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-sand/40"
                >
                  <Plus aria-hidden={true} className="size-4" />
                  <span>افزودن آدرس جدید</span>
                </button>
              ) : (
                <form
                  onSubmit={(event) => {
                    void addressForm.handleSubmit(handleSaveNewAddress)(event);
                  }}
                  className="space-y-4 border border-line bg-white p-6"
                >
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <h2 className="text-sm font-semibold text-ink">
                      افزودن آدرس جدید
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowNewAddressForm(false)}
                      className="cursor-pointer text-xs text-muted-foreground hover:text-ink"
                    >
                      انصراف
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Input
                        placeholder="عنوان آدرس (مثلاً خانه)"
                        className="h-11 bg-cream text-xs"
                        {...addressForm.register('title')}
                      />
                      {addressForm.formState.errors.title ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.title.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <Input
                        placeholder="نام و نام خانوادگی گیرنده"
                        className="h-11 bg-cream text-xs"
                        {...addressForm.register('recipientName')}
                      />
                      {addressForm.formState.errors.recipientName ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.recipientName.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <select
                        className="h-11 w-full border border-line bg-cream px-3 text-xs text-ink"
                        {...addressForm.register('province')}
                      >
                        {PROVINCES.map((prov) => (
                          <option key={prov} value={prov}>
                            {prov}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <Input
                        placeholder="شهر"
                        className="h-11 bg-cream text-xs"
                        {...addressForm.register('city')}
                      />
                      {addressForm.formState.errors.city ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.city.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Input
                      placeholder="نشانی دقیق (خیابان، کوچه)"
                      className="h-11 bg-cream text-xs"
                      {...addressForm.register('street')}
                    />
                    {addressForm.formState.errors.street ? (
                      <p className="text-[11px] text-sale">
                        {addressForm.formState.errors.street.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-1">
                      <Input
                        placeholder="پلاک / واحد"
                        className="h-11 bg-cream text-xs"
                        {...addressForm.register('unit')}
                      />
                      {addressForm.formState.errors.unit ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.unit.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <Input
                        dir="ltr"
                        inputMode="numeric"
                        placeholder="کد پستی ۱۰ رقمی"
                        className="h-11 bg-cream text-start text-xs"
                        {...addressForm.register('postalCode')}
                      />
                      {addressForm.formState.errors.postalCode ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.postalCode.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <Input
                        dir="ltr"
                        inputMode="tel"
                        placeholder="شماره موبایل"
                        className="h-11 bg-cream text-start text-xs"
                        {...addressForm.register('mobile')}
                      />
                      {addressForm.formState.errors.mobile ? (
                        <p className="text-[11px] text-sale">
                          {addressForm.formState.errors.mobile.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Neshan Map Pin Picker Slot */}
                  <div className="flex h-32 items-center justify-center gap-2 border border-line bg-sand/60 text-xs text-muted-foreground">
                    <MapPin
                      aria-hidden={true}
                      className="size-4 text-gold-text"
                    />
                    <span>
                      انتخاب موقعیت دقیق روی نقشه نشان (Neshan Map Picker)
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="h-11 cursor-pointer bg-ink px-6 text-xs font-medium text-cream hover:bg-ink-2"
                  >
                    ثبت آدرس
                  </button>
                </form>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!activeAddress}
                  onClick={() => setStep(2)}
                  className="h-12 cursor-pointer bg-ink px-10 text-sm font-medium text-cream transition-colors hover:bg-ink-2 disabled:opacity-40"
                >
                  ادامه: روش ارسال
                </button>
              </div>
            </section>
          ) : null}

          {/* STEP 2: SHIPPING */}
          {step === 2 ? (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-ink">روش ارسال</h1>
                <span className="text-xs text-muted-foreground">۲ از ۴</span>
              </div>

              {activeAddress ? (
                <div className="flex items-center justify-between border border-line bg-sand/40 px-4 py-3 text-xs">
                  <span className="text-ink-2">
                    ارسال به: <strong>{activeAddress.title}</strong> (
                    {activeAddress.city})
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer font-medium text-gold-text underline underline-offset-4"
                  >
                    تغییر
                  </button>
                </div>
              ) : null}

              <RadioGroup
                value={shippingMethod}
                onValueChange={(value) =>
                  setShippingMethod(value as ShippingMethodId)
                }
                className="space-y-3"
              >
                {shippingOptions.map((option) => {
                  const isDisabled =
                    option.tehranOnly === true &&
                    activeAddress?.province !== 'تهران';
                  const isSelected = shippingMethod === option.id;

                  return (
                    <label
                      key={option.id}
                      className={cn(
                        'flex items-center justify-between gap-4 border p-5 transition-colors',
                        isDisabled
                          ? 'cursor-not-allowed border-line bg-sand/30 opacity-50'
                          : isSelected
                            ? 'cursor-pointer border-ink bg-white'
                            : 'cursor-pointer border-line bg-cream hover:border-ink/60',
                      )}
                    >
                      <div className="flex items-center gap-3.5">
                        <RadioGroupItem
                          value={option.id}
                          disabled={isDisabled}
                        />
                        <div className="space-y-1">
                          <span className="block text-sm font-semibold text-ink">
                            {option.titleFa}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {option.etaFa}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-semibold text-ink">
                        {option.costToman === 0
                          ? 'رایگان'
                          : formatToman(option.costToman)}
                      </span>
                    </label>
                  );
                })}
              </RadioGroup>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="h-12 cursor-pointer border border-line px-6 text-xs font-medium text-ink hover:border-ink"
                >
                  بازگشت
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="h-12 cursor-pointer bg-ink px-10 text-sm font-medium text-cream hover:bg-ink-2"
                >
                  ادامه: پرداخت
                </button>
              </div>
            </section>
          ) : null}

          {/* STEP 3: PAYMENT & MARKETING CONSENT */}
          {step === 3 ? (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-ink">شیوه پرداخت</h1>
                <span className="text-xs text-muted-foreground">۳ از ۴</span>
              </div>

              <div className="border border-ink bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <ShieldCheck
                      aria-hidden={true}
                      className="size-5 text-gold-text"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-ink">
                        پرداخت اینترنتی از طریق درگاه زرین‌پال
                      </p>
                      <p className="text-xs text-muted-foreground">
                        قابل پرداخت با تمامی کارت‌های عضو شبکه شتاب
                      </p>
                    </div>
                  </div>
                  <span className="bg-sand px-2.5 py-1 text-[11px] font-medium text-ink">
                    انتخاب‌شده
                  </span>
                </div>
              </div>

              {/* Client-Requested SMS Marketing Consent (RFM & CRM Compliance) */}
              <div className="border border-line bg-sand/40 p-4">
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-ink-2">
                  <Checkbox
                    checked={smsMarketingConsent}
                    onCheckedChange={(checked) =>
                      setSmsMarketingConsent(checked === true)
                    }
                    className="mt-1"
                  />
                  <span>
                    مایلم پیامک‌های اطلاع‌رسانی شارژ مجدد، تخفیف‌های ویژه و
                    پیشنهادهای شخصی‌سازی‌شده عطر را از لطافه ایران دریافت کنم.
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-12 cursor-pointer border border-line px-6 text-xs font-medium text-ink hover:border-ink"
                >
                  بازگشت
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="h-12 cursor-pointer bg-ink px-10 text-sm font-medium text-cream hover:bg-ink-2"
                >
                  ادامه: بازبینی نهایی
                </button>
              </div>
            </section>
          ) : null}

          {/* STEP 4: REVIEW & PAY */}
          {step === 4 ? (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-ink">
                  بازبینی نهایی سفارش
                </h1>
                <span className="text-xs text-muted-foreground">۴ از ۴</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 border border-line bg-white p-5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">آدرس تحویل</span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="cursor-pointer text-gold-text underline underline-offset-4"
                    >
                      ویرایش
                    </button>
                  </div>
                  {activeAddress ? (
                    <p className="leading-6 text-ink-2">
                      {activeAddress.recipientName} — {activeAddress.province}،{' '}
                      {activeAddress.city}، {activeAddress.street}،{' '}
                      {activeAddress.unit}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2 border border-line bg-white p-5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">
                      ارسال و پرداخت
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="cursor-pointer text-gold-text underline underline-offset-4"
                    >
                      ویرایش
                    </button>
                  </div>
                  <p className="flex items-center gap-1.5 text-ink-2">
                    <Truck
                      aria-hidden={true}
                      className="size-3.5 text-gold-text"
                    />
                    <span>
                      {activeShipping?.titleFa} ({activeShipping?.etaFa})
                    </span>
                  </p>
                  <p className="text-muted-foreground">درگاه امن زرین‌پال</p>
                </div>
              </div>

              {giftWrap && giftNote.trim() ? (
                <div className="border border-line bg-sand/40 p-4 text-xs">
                  <span className="font-semibold text-ink">
                    یادداشت کارت هدیه:{' '}
                  </span>
                  <span className="text-ink-2">«{giftNote}»</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="h-12 cursor-pointer border border-line px-6 text-xs font-medium text-ink hover:border-ink"
                >
                  بازگشت
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCompleteOrder('failed')}
                    className="h-12 cursor-pointer border border-sale px-5 text-xs font-medium text-sale transition-colors hover:bg-sale hover:text-cream"
                  >
                    شبیه‌سازی خطای درگاه
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCompleteOrder('success')}
                    className="h-12 cursor-pointer bg-ink px-8 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
                  >
                    پرداخت {formatToman(finalPayable)}
                  </button>
                </div>
              </div>
            </section>
          ) : null}
        </div>

        {/* Sticky Order Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-5 border border-line bg-white p-6">
            <h2 className="text-sm font-semibold text-ink">
              خلاصه سفارش ({formatNumberFa(totalCount)})
            </h2>

            <ul className="divide-y divide-line border-y border-line">
              {safeItems.map((item) => (
                <li
                  key={item.variantId}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden bg-sand">
                      <AtelierImage
                        src={item.image}
                        alt={item.nameFa}
                        placeholderLabel={item.nameEn.slice(0, 1)}
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p dir="ltr" className="font-display text-sm text-ink">
                        {item.nameEn}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {formatNumberFa(item.quantity)} عدد
                      </p>
                    </div>
                  </div>
                  <span className="font-medium text-ink">
                    {formatToman(item.priceToman * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between text-ink-2">
                <dt>جمع کالاها</dt>
                <dd>{formatToman(itemsSubtotal)}</dd>
              </div>

              {discountAmount > 0 ? (
                <div className="flex justify-between text-success">
                  <dt>تخفیف ({couponCode})</dt>
                  <dd>-{formatToman(discountAmount)}</dd>
                </div>
              ) : null}

              {giftWrapCost > 0 ? (
                <div className="flex justify-between text-ink-2">
                  <dt>بسته‌بندی هدیه</dt>
                  <dd>{formatToman(giftWrapCost)}</dd>
                </div>
              ) : null}

              <div className="flex justify-between text-ink-2">
                <dt>ارسال · {activeShipping?.titleFa}</dt>
                <dd>
                  {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-sm font-semibold text-ink">مبلغ نهایی</span>
              <span className="text-lg font-semibold text-ink">
                {formatToman(finalPayable)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
