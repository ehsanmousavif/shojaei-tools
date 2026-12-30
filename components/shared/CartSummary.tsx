import type { ReactNode } from "react";
import { Truck } from "lucide-react";
import { Price } from "@/components/shared/TomanIcon";
import { Badge } from "@/components/ui/Badge";
import { SHIPPING_CONFIG } from "@/constants/store";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import type { CartTotals, DiscountCode } from "@/types/cart";

interface CartSummaryProps {
  totals: CartTotals;
  appliedDiscount?: DiscountCode | null;
  title?: string;
  children?: ReactNode;
  className?: string;
}

export function CartSummary({
  totals,
  appliedDiscount,
  title = "خلاصه سفارش",
  children,
  className,
}: CartSummaryProps) {
  const totalSavings =
    totals.productDiscountTotal + totals.couponDiscountTotal;

  return (
    <aside
      className={cn(
        "flex flex-col gap-5 rounded-2xl bg-surface p-4",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <span className="text-xs font-medium text-ink-muted">
          {toPersianDigits(totals.itemCount)} قلم کالا
        </span>
      </div>

      {/* Free Shipping Indicator */}
      <div
        className={cn(
          "flex items-start gap-2.5 rounded-xl p-4 text-xs leading-5",
          totals.isFreeShipping
            ? "bg-success-bg text-success"
            : "bg-canvas text-ink-secondary"
        )}
      >
        <Truck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          {totals.isFreeShipping ? (
            <p className="font-semibold">
              سفارش شما شامل ارسال رایگان سراسری است.
            </p>
          ) : (
            <p>
              با افزودن{" "}
              <strong className="font-bold text-ink">
                <Price
                  amount={totals.freeShippingRemaining}
                  iconClassName="size-3.5 mb-0.5"
                />
              </strong>{" "}
              دیگر، ارسال سفارش شما رایگان می‌شود (آستانه ارسال رایگان:{" "}
              <Price
                amount={SHIPPING_CONFIG.freeShippingThreshold}
                iconClassName="size-3.5 mb-0.5"
              />
              ).
            </p>
          )}
        </div>
      </div>

      <dl className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-ink-secondary">جمع کل کالاها</dt>
          <dd className="font-semibold text-ink">
            <Price amount={totals.originalSubtotal} iconClassName="size-4 mb-0.5" />
          </dd>
        </div>

        {totals.productDiscountTotal > 0 ? (
          <div className="flex items-center justify-between gap-2 text-success">
            <dt>تخفیف محصولات</dt>
            <dd className="font-semibold">
              <Price
                amount={totals.productDiscountTotal}
                suffix="−"
                iconClassName="size-4 mb-0.5"
              />
            </dd>
          </div>
        ) : null}

        {totals.couponDiscountTotal > 0 && appliedDiscount ? (
          <div className="flex items-center justify-between gap-2 text-success">
            <dt className="flex items-center gap-1.5">
              <span>کد تخفیف</span>
              <Badge tone="success">
                <span dir="ltr">{appliedDiscount.code}</span>
              </Badge>
            </dt>
            <dd className="font-semibold">
              <Price
                amount={totals.couponDiscountTotal}
                suffix="−"
                iconClassName="size-4 mb-0.5"
              />
            </dd>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-2">
          <dt className="text-ink-secondary">هزینه ارسال</dt>
          <dd className="font-semibold text-ink">
            {totals.isFreeShipping ? (
              <span className="text-success">رایگان</span>
            ) : (
              <Price amount={totals.shippingCost} iconClassName="size-4 mb-0.5" />
            )}
          </dd>
        </div>
      </dl>

      <div className="border-t border-line pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-bold text-ink">مبلغ قابل پرداخت</span>
          <Price
            amount={totals.payableTotal}
            className="text-xl font-extrabold text-ink"
            iconClassName="size-5 mb-1"
          />
        </div>
        {totalSavings > 0 ? (
          <p className="mt-1.5 text-xs font-medium text-success">
            سود شما از این خرید:{" "}
            <Price amount={totalSavings} iconClassName="size-3.5 mb-0.5" />
          </p>
        ) : null}
      </div>

      {children ? <div className="flex flex-col gap-2.5">{children}</div> : null}
    </aside>
  );
}
