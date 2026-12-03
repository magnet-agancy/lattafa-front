import type { OrderStatus } from '@/features/account/data/mock-account';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<OrderStatus, string> = {
  processing: 'bg-[#F5E9D6] text-warning',
  shipped: 'bg-[#E5ECF7] text-info',
  delivered: 'bg-[#E2F0E6] text-success',
  cancelled: 'bg-[#F6E4E2] text-sale',
};

interface OrderStatusPillProps {
  status: OrderStatus;
  labelFa: string;
}

export function OrderStatusPill({ status, labelFa }: OrderStatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap',
        STATUS_STYLES[status],
      )}
    >
      {labelFa}
    </span>
  );
}
