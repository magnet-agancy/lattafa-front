'use client';

import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const SUPPORT_TOPICS = [
  'پیگیری سفارش',
  'استعلام اصالت',
  'مشاوره انتخاب عطر',
  'درخواست مرجوعی',
  'سایر موارد',
] as const;

export function ContactForms() {
  const [supportName, setSupportName] = useState('');
  const [supportMobile, setSupportMobile] = useState('');
  const [supportTopic, setSupportTopic] = useState<string>(SUPPORT_TOPICS[0]);
  const [supportMessage, setSupportMessage] = useState('');

  const [shopName, setShopName] = useState('');
  const [shopCity, setShopCity] = useState('');
  const [managerName, setManagerName] = useState('');
  const [managerPhone, setManagerPhone] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState('');

  function handleSupportSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSupportName('');
    setSupportMobile('');
    setSupportMessage('');
    toast('پیام شما ثبت شد. کارشناسان ما در ساعات کاری با شما تماس می‌گیرند.');
  }

  function handleWholesaleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShopName('');
    setShopCity('');
    setManagerName('');
    setManagerPhone('');
    setMonthlyVolume('');
    toast('درخواست همکاری عمده ثبت شد. واحد فروش سازمانی با شما تماس می‌گیرد.');
  }

  return (
    <div className="space-y-16">
      {/* Retail Support Section */}
      <section className="mx-auto max-w-[1440px] space-y-10 px-4 pt-10 sm:px-6 lg:px-16 lg:pt-16">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink lg:text-[40px]">
            تماس با ما
          </h1>
          <p className="text-sm text-ink-2">
            پاسخ‌گویی شنبه تا پنجشنبه ۹ تا ۱۸. پیش از تماس،{' '}
            <Link
              href="/faq"
              className="text-gold-text underline underline-offset-4 hover:text-ink"
            >
              سؤالات متداول
            </Link>{' '}
            را ببینید.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Support Form */}
          <form
            onSubmit={handleSupportSubmit}
            className="space-y-4 border border-line bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-ink"
                >
                  نام و نام خانوادگی
                </label>
                <Input
                  id="contact-name"
                  required={true}
                  value={supportName}
                  onChange={(event) => setSupportName(event.target.value)}
                  className="h-11 bg-cream text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-mobile"
                  className="text-xs font-medium text-ink"
                >
                  شماره موبایل
                </label>
                <Input
                  id="contact-mobile"
                  dir="ltr"
                  inputMode="tel"
                  required={true}
                  placeholder="09123456789"
                  value={supportMobile}
                  onChange={(event) => setSupportMobile(event.target.value)}
                  className="h-11 bg-cream text-start text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-topic"
                className="text-xs font-medium text-ink"
              >
                موضوع
              </label>
              <select
                id="contact-topic"
                value={supportTopic}
                onChange={(event) => setSupportTopic(event.target.value)}
                className="h-11 w-full border border-line bg-cream px-3 text-sm text-ink"
              >
                {SUPPORT_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-ink"
              >
                پیام شما
              </label>
              <Textarea
                id="contact-message"
                rows={4}
                required={true}
                value={supportMessage}
                onChange={(event) => setSupportMessage(event.target.value)}
                className="bg-cream text-sm"
              />
            </div>

            <button
              type="submit"
              className="h-12 cursor-pointer bg-ink px-8 text-sm font-medium text-cream transition-colors hover:bg-ink-2"
            >
              ارسال پیام
            </button>
          </form>

          {/* Contact Channels + Showroom Map */}
          <div className="space-y-6 lg:col-span-5">
            <ul className="divide-y divide-line border border-line bg-white px-6 text-sm">
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone aria-hidden={true} className="size-4 text-gold-text" />
                  <span>تلفن</span>
                </span>
                <span dir="ltr" className="font-medium text-ink">
                  ۰۲۱-۹۱۰۰۰۰۰۰
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MessageCircle
                    aria-hidden={true}
                    className="size-4 text-gold-text"
                  />
                  <span>واتساپ / تلگرام</span>
                </span>
                <span dir="ltr" className="font-medium text-ink">
                  ۰۹۰۲-۰۰۰-۰۰۰۰
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail aria-hidden={true} className="size-4 text-gold-text" />
                  <span>ایمیل</span>
                </span>
                <span dir="ltr" className="font-medium text-ink">
                  support@lattafa.ir
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin
                    aria-hidden={true}
                    className="size-4 text-gold-text"
                  />
                  <span>آدرس</span>
                </span>
                <span className="text-end text-xs font-medium text-ink">
                  تهران، خیابان ولیعصر
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock aria-hidden={true} className="size-4 text-gold-text" />
                  <span>ساعات کاری</span>
                </span>
                <span className="text-xs font-medium text-ink">
                  شنبه تا پنجشنبه ۹ تا ۱۸
                </span>
              </li>
            </ul>

            <div className="flex h-48 items-center justify-center gap-2 border border-line bg-sand/60 text-xs text-muted-foreground">
              <MapPin aria-hidden={true} className="size-4 text-gold-text" />
              <span>نقشه نشان · موقعیت شوروم لطافه ایران</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Noir Wholesale Inquiry Section */}
      <section className="mb-16 bg-noir py-14 text-noir-text lg:mb-24 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-16">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.1em] text-gold">
              همکاری عمده
            </p>
            <h2 className="text-2xl font-semibold text-noir-text lg:text-[32px]">
              فروشنده یا عطرفروشی هستید؟
            </h2>
            <p className="text-sm leading-8 text-noir-text/75">
              برای دریافت لیست قیمت عمده و شرایط فروشندگی مجاز لطافه ایران، فرم
              مقابل را تکمیل کنید.
            </p>
          </div>

          <form
            onSubmit={handleWholesaleSubmit}
            className="space-y-4 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required={true}
                value={shopName}
                onChange={(event) => setShopName(event.target.value)}
                placeholder="نام فروشگاه"
                className="h-12 border border-noir-text/20 bg-transparent px-4 text-sm text-noir-text placeholder:text-noir-text/45 focus:border-gold focus:outline-none"
              />
              <input
                type="text"
                required={true}
                value={shopCity}
                onChange={(event) => setShopCity(event.target.value)}
                placeholder="شهر"
                className="h-12 border border-noir-text/20 bg-transparent px-4 text-sm text-noir-text placeholder:text-noir-text/45 focus:border-gold focus:outline-none"
              />
              <input
                type="text"
                required={true}
                value={managerName}
                onChange={(event) => setManagerName(event.target.value)}
                placeholder="نام مسئول"
                className="h-12 border border-noir-text/20 bg-transparent px-4 text-sm text-noir-text placeholder:text-noir-text/45 focus:border-gold focus:outline-none"
              />
              <input
                type="tel"
                dir="ltr"
                required={true}
                value={managerPhone}
                onChange={(event) => setManagerPhone(event.target.value)}
                placeholder="شماره تماس"
                className="h-12 border border-noir-text/20 bg-transparent px-4 text-start text-sm text-noir-text placeholder:text-noir-text/45 focus:border-gold focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={monthlyVolume}
              onChange={(event) => setMonthlyVolume(event.target.value)}
              placeholder="حجم خرید ماهانه تقریبی"
              className="h-12 w-full border border-noir-text/20 bg-transparent px-4 text-sm text-noir-text placeholder:text-noir-text/45 focus:border-gold focus:outline-none"
            />

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="h-12 cursor-pointer bg-gold px-8 text-sm font-medium text-ink transition-opacity hover:opacity-90"
              >
                ارسال درخواست
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
