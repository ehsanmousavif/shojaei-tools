import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/shared/OrderStatusBadge";
import { Price } from "@/components/shared/TomanIcon";
import { toPersianDigits } from "@/lib/format";
import type { Order } from "@/types/order";

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const totalQuantity = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-surface p-4 transition-colors hover:bg-surface-strong/60">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-ink-muted">شماره سفارش</span>
            <span dir="ltr" className="text-sm font-bold text-ink font-mono">
              {order.orderNumber}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-ink-muted">تاریخ ثبت</span>
            <span className="text-sm font-medium text-ink">
              {order.createdAtLabel}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-ink-muted">مبلغ کل</span>
            <Price
              amount={order.totalAmount}
              className="text-sm font-extrabold text-ink"
              iconClassName="size-3.5 mb-0.5"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PaymentStatusBadge status={order.payment.status} />
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto">
          {order.items.slice(0, 4).map((item) => (
            <div
              key={item.productId}
              className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-canvas p-1"
              title={item.productName}
            >
              <Image
                src={item.productImage}
                alt={item.productName}
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
          ))}
          <span className="text-xs font-medium text-ink-secondary whitespace-nowrap">
            {toPersianDigits(totalQuantity)} قلم کالا
          </span>
        </div>

        <Link
          href={`/account/orders/${order.id}`}
          className="inline-flex h-10 items-center gap-1 rounded-lg bg-canvas px-4 text-sm font-semibold text-ink transition-colors hover:bg-dark hover:text-white"
        >
          <span>مشاهده جزئیات سفارش</span>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
