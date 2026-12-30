import TomanIcon from "@/components/shared/TomanIcon";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import {
  calculateDiscountPercent,
  formatNumber,
  toPersianDigits,
} from "@/lib/format";

interface ProductPriceProps {
  price: number;
  discountedPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProductPrice({
  price,
  discountedPrice,
  size = "md",
  className,
}: ProductPriceProps) {
  const discountPercent = calculateDiscountPercent(price, discountedPrice);
  const hasDiscount = discountPercent > 0 && discountedPrice !== undefined;
  const finalPrice = hasDiscount ? discountedPrice : price;

  const mainPriceClass =
    size === "lg"
      ? "text-2xl sm:text-3xl font-extrabold"
      : size === "sm"
        ? "text-sm font-bold"
        : "text-base sm:text-lg font-extrabold";

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {hasDiscount ? (
        <div className="flex items-center gap-2">
          <span className="text-xs text-primary font-semibold">
            {toPersianDigits(discountPercent)}٪ تخفیف
          </span>
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-1 text-ink">
        <span className={cn("tabular-nums", mainPriceClass)}>
          {formatNumber(finalPrice)}
        </span>
        {hasDiscount ? (
          <span className="text-xs sm:text-sm text-ink-muted line-through tabular-nums">
            {formatNumber(price)}
          </span>
        ) : null}
        <TomanIcon
          className={cn(
            "text-ink-muted shrink-0",
            size === "lg"
              ? "size-5 sm:size-6 mb-1"
              : size === "sm"
                ? "size-3.5 mb-0.5"
                : "size-4 mb-0.5",
          )}
        />
      </div>
    </div>
  );
}
