"use client";

import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Package,
  RefreshCw,
} from "lucide-react";
import { Price } from "@/components/shared/TomanIcon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { MOCK_ORDERS } from "@/data/orders";
import { useStore } from "@/providers/StoreProvider";

interface PaymentResultViewProps {
  variant: "success" | "failed";
  orderId?: string;
}

export function PaymentResultView({
  variant,
  orderId,
}: PaymentResultViewProps) {
  const { getOrderByIdFromStore } = useStore();

  const fallbackOrder =
    variant === "success"
      ? MOCK_ORDERS[0]
      : MOCK_ORDERS.find((o) => o.status === "payment_failed") ?? MOCK_ORDERS[0];

  const order =
    (orderId ? getOrderByIdFromStore(orderId) : undefined) ?? fallbackOrder;

  const isSuccess = variant === "success";

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div
        className={`flex flex-col items-center rounded-2xl p-4 text-center ${
          isSuccess ? "bg-success-bg" : "bg-danger-bg"
        }`}
      >
        <div
          className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-canvas ${
            isSuccess ? "text-success" : "text-danger"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-9 w-9" aria-hidden="true" />
          )}
        </div>

        <Badge tone={isSuccess ? "success" : "danger"} className="mb-3">
          {isSuccess ? "تراکنش تایید شد" : "تراکنش ناموفق"}
        </Badge>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
          {isSuccess
            ? "پرداخت شما با موفقیت انجام شد"
            : "پرداخت سفارش تکمیل نشد"}
        </h1>

        <p className="mt-3 max-w-lg text-sm leading-6 text-ink-secondary">
          {isSuccess
            ? "سفارش شما با موفقیت در سامانه فروشگاه ابزار شجاعی ثبت شد و وارد مرحله پردازش و آماده‌سازی انبار گردید."
            : "در فرآیند پرداخت خطایی رخ داد یا عملیات توسط کاربر لغو شد. اقلام شما همچنان در سبد خرید محفوظ هستند و می‌توانید مجدداً اقدام کنید."}
        </p>
      </div>

      {/* Order Summary Box */}
      <div className="rounded-2xl bg-surface p-4">
        <h2 className="mb-4 text-base font-bold text-ink">
          اطلاعات سفارش و تراکنش
        </h2>

        <dl className="divide-y divide-line text-sm">
          <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
            <dt className="text-ink-muted">شماره سفارش</dt>
            <dd dir="ltr" className="font-mono font-bold text-ink">
              {order.orderNumber}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">مبلغ سفارش</dt>
            <dd className="font-extrabold text-ink">
              <Price amount={order.totalAmount} iconClassName="size-4 mb-0.5" />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">تاریخ ثبت</dt>
            <dd className="font-medium text-ink">{order.createdAtLabel}</dd>
          </div>
          {isSuccess && order.payment.trackingCode ? (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-muted">کد پیگیری بانکی</dt>
              <dd dir="ltr" className="font-mono font-bold text-success">
                {order.payment.trackingCode}
              </dd>
            </div>
          ) : null}
          <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
            <dt className="text-ink-muted">گیرنده مرسوله</dt>
            <dd className="font-medium text-ink">
              {order.deliveryAddress.recipientName}
            </dd>
          </div>
        </dl>

        {!isSuccess ? (
          <p className="mt-4 rounded-xl bg-canvas p-4 text-xs leading-5 text-ink-secondary">
            در صورتی که وجه از حساب بانکی شما کسر شده باشد، طبق مقررات شبکه
            شاپرک حداکثر ظرف ۷۲ ساعت به‌صورت خودکار به حساب شما بازگردانده خواهد
            شد.
          </p>
        ) : null}
      </div>

      {/* Navigation Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {isSuccess ? (
          <>
            <ButtonLink
              href={`/account/orders/${order.id}`}
              variant="primary"
              size="lg"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
              <span>مشاهده و پیگیری سفارش</span>
            </ButtonLink>
            <ButtonLink href="/products" variant="outline" size="lg">
              <span>ادامه خرید در فروشگاه</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href="/checkout" variant="primary" size="lg">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>تلاش مجدد برای پرداخت</span>
            </ButtonLink>
            <ButtonLink href="/cart" variant="secondary" size="lg">
              <span>بازگشت به سبد خرید</span>
            </ButtonLink>
            <ButtonLink href="/account/orders" variant="outline" size="lg">
              <span>مشاهده سفارش‌ها</span>
            </ButtonLink>
          </>
        )}
      </div>
    </div>
  );
}
