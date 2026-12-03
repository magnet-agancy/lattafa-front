import type { Metadata } from 'next';

import { AuthenticityVerifier } from '@/features/authenticity/components/authenticity-verifier';

export const metadata: Metadata = {
  title: 'استعلام اصالت کالا',
  description:
    'پیش از باز کردن پلمب، کد یکتای هولوگرام یا QR عطر لطافه خود را به‌صورت آنلاین استعلام کنید.',
  alternates: { canonical: '/authenticity' },
};

export default function AuthenticityPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
      <AuthenticityVerifier />
    </section>
  );
}