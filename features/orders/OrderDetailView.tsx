"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  MapPin,
  Phone,
  RefreshCw,
} from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/shared/OrderStatusBadge";
import { OrderTimeline } from "@/components/shared/OrderTimeline";
import { Price } from "@/components/shared/TomanIcon";
import { ButtonLink } from "@/components/ui/Button";
import {
  formatPhoneDisplay,
  toPersianDigits,
} from "@/lib/format";
import { useProductSheet } from "@/providers/ProductSheetProvider";
import { useStore } from "@/providers/StoreProvider";
import type { Order } from "@/types/order";

interface OrderDetailViewProps {
  orderId: string;
  initialOrder?: Order;
}

export function OrderDetailView({
  orderId,
  initialOrder,
}: OrderDetailViewProps) {
  const { getOrderByIdFromStore } = useStore();
  const { openProductSheet } = useProductSheet();
  const order = getOrderByIdFromStore(orderId) ?? initialOrder;

  if (!order) {
    return (
      <ErrorState
        title="سفارش مورد نظر یافت نشد"
        description={`سفارشی با شناسه ${orderId} در حساب کاربری شما پیدا نشد.`}
        actionLabel="بازگشت به فهرست سفارش‌ها"
        actionHref="/account/orders"
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/account/orders"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-brand transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>بازگشت به فهرست سفارش‌ها</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-extrabold text-ink">
              جزئیات سفارش{" "}
              <span dir="ltr" className="font-mono">
                {order.orderNumber}
              </span>
            </h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-xs text-ink-muted">
            تاریخ ثبت سفارش: {order.createdAtLabel}
          </p>
        </div>

        {order.status === "awaiting_payment" ||
        order.status === "payment_failed" ? (
          <ButtonLink href="/checkout" variant="primary" size="md">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>تکمیل یا تلاش مجدد پرداخت</span>
          </ButtonLink>
        ) : null}
      </div>

      {/* Order Progress Timeline */}
      <OrderTimeline
        status={order.status}
        updatedAtLabel={order.updatedAtLabel}
        statusNote={order.statusNote}
      />

      {/* Delivery Address & Payment Information */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-ink">
            <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
            نشانی تحویل سفارش
          </h2>
          <p className="text-sm font-bold text-ink">
            {order.deliveryAddress.recipientName}
          </p>
          <p className="text-sm leading-6 text-ink-secondary">
            {order.deliveryAddress.fullAddress}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span dir="ltr">
                {formatPhoneDisplay(order.deliveryAddress.phone)}
              </span>
            </span>
            <span>
              کد پستی:{" "}
              <span dir="ltr">
                {toPersianDigits(order.deliveryAddress.postalCode)}
              </span>
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <CreditCard className="h-4 w-4 text-brand" aria-hidden="true" />
              اطلاعات پرداخت
            </h2>
            <PaymentStatusBadge status={order.payment.status} />
          </div>

          <dl className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-muted">روش پرداخت</dt>
              <dd className="font-semibold text-ink">{order.payment.method}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-muted">درگاه</dt>
              <dd className="font-medium text-ink">
                {order.payment.gatewayName}
              </dd>
            </div>
            {order.payment.trackingCode ? (
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">کد پیگیری</dt>
                <dd dir="ltr" className="font-mono font-bold text-ink">
                  {order.payment.trackingCode}
                </dd>
              </div>
            ) : null}
            {order.payment.paidAt ? (
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">زمان پرداخت</dt>
                <dd className="font-medium text-ink">{order.payment.paidAt}</dd>
              </div>
            ) : null}
          </dl>
        </section>
      </div>

      {/* Purchased Products Table/List */}
      <section className="rounded-2xl bg-surface p-4">
        <h2 className="mb-4 text-base font-bold text-ink">
          اقلام سفارش ({toPersianDigits(order.items.length)} ردیف)
        </h2>

        <ul className="divide-y divide-line">
          {order.items.map((item) => {
            const finalUnit = item.discountedUnitPrice ?? item.unitPrice;
            return (
              <li
                key={item.productId}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <button
                    type="button"
                    onClick={() => openProductSheet(item.productSlug)}
                    aria-label={`مشاهده جزئیات ${item.productName}`}
                    className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-canvas p-1 cursor-pointer"
                  >
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      sizes="72px"
                      className="object-contain p-1"
                    />
                  </button>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => openProductSheet(item.productSlug)}
                      className="text-start text-sm font-bold leading-6 text-ink hover:text-brand transition-colors cursor-pointer"
                    >
                      {item.productName}
                    </button>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                      <span dir="ltr" className="font-mono">
                        {item.sku}
                      </span>
                      <span>
                        تعداد: {toPersianDigits(item.quantity)} {item.salesUnit}
                      </span>
                      <span>
                        قیمت واحد:{" "}
                        <Price
                          amount={finalUnit}
                          iconClassName="size-3.5 mb-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end shrink-0">
                  <span className="text-xs text-ink-muted sm:hidden">
                    جمع ردیف
                  </span>
                  <Price
                    amount={finalUnit * item.quantity}
                    className="text-base font-extrabold text-ink"
                    iconClassName="size-4 mb-0.5"
                  />
                </div>
              </li>
            );
          })}
        </ul>

        {/* Financial Breakdown */}
        <dl className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-ink-secondary">جمع کل کالاها</dt>
            <dd className="font-semibold text-ink">
              <Price amount={order.subtotal} iconClassName="size-4 mb-0.5" />
            </dd>
          </div>

          {order.discountAmount > 0 ? (
            <div className="flex items-center justify-between gap-2 text-success">
              <dt>
                مجموع تخفیف
                {order.couponCode ? ` (کد ${order.couponCode})` : ""}
              </dt>
              <dd className="font-semibold">
                <Price
                  amount={order.discountAmount}
                  suffix="−"
                  iconClassName="size-4 mb-0.5"
                />
              </dd>
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-2">
            <dt className="text-ink-secondary">هزینه ارسال</dt>
            <dd className="font-semibold text-ink">
              {order.shippingCost === 0 ? (
                "رایگان"
              ) : (
                <Price amount={order.shippingCost} iconClassName="size-4 mb-0.5" />
              )}
            </dd>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-line pt-3">
            <dt className="text-base font-bold text-ink">مبلغ نهایی سفارش</dt>
            <dd className="text-xl font-extrabold text-ink">
              <Price amount={order.totalAmount} iconClassName="size-5 mb-1" />
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
