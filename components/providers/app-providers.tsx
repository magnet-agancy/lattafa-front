'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import type { ReactNode } from 'react';
import { useState } from 'react';

import { DirectionProvider } from '@/components/ui/direction';
import { Toaster } from '@/components/ui/sonner';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <DirectionProvider direction="rtl">
      <NuqsAdapter>
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster
            dir="rtl"
            position="bottom-center"
            duration={4000}
            toastOptions={{
              classNames: {
                toast:
                  'rounded-none bg-ink text-cream border border-ink shadow-[var(--shadow-floating)]',
                actionButton: 'rounded-none bg-transparent text-gold',
              },
            }}
          />
        </QueryClientProvider>
      </NuqsAdapter>
    </DirectionProvider>
  );
}