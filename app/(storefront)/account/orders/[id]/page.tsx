import { Suspense } from 'react';

import { OrderDetailClient } from '@/features/account/components/order-detail-client';

interface AccountOrderDetailPageProps {
  params: Promise<{ id: string }>;
}

async function OrderDetailContent({ params }: AccountOrderDetailPageProps) {
  const { id } = await params;
  return <OrderDetailClient orderId={id} />;
}

function OrderDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-48 animate-pulse bg-sand" />
      <div className="h-72 animate-pulse bg-sand" />
      <div className="h-48 animate-pulse bg-sand" />
    </div>
  );
}

export default function AccountOrderDetailPage({
  params,
}: AccountOrderDetailPageProps) {
  return (
    <Suspense fallback={<OrderDetailSkeleton />}>
      <OrderDetailContent params={params} />
    </Suspense>
  );
}
