import type { Metadata } from 'next';

import { ContactForms } from '@/features/brand/components/contact-forms';

export const metadata: Metadata = {
  title: 'تماس با ما و همکاری عمده',
  description:
    'راه‌های ارتباط با پشتیبانی لطافه ایران و فرم درخواست دریافت لیست قیمت عمده و فروشندگی مجاز.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactForms />;
}
