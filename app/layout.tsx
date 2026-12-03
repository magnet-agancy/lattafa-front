// app/layout.tsx
import './globals.css';

import type { Metadata, Viewport } from 'next';
import { Cormorant, Vazirmatn } from 'next/font/google';
import type { ReactNode } from 'react';

import { AppProviders } from '@/components/providers/app-providers';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir',
  ),
  title: {
    default: 'لطافه ایران | نمایندگی رسمی عطرهای لطافه در ایران',
    template: '%s | لطافه ایران',
  },
  description:
    'فروشگاه رسمی عطرهای لطافه امارات در ایران با ضمانت اصالت، کد استعلام QR و ارسال سریع به سراسر کشور.',
  openGraph: {
    locale: 'fa_IR',
    type: 'website',
    siteName: 'لطافه ایران',
  },
};

export const viewport: Viewport = {
  themeColor: '#F7F4EE',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${cormorant.variable}`}
    >
      <body className="min-h-dvh bg-cream text-ink">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}