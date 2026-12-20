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
          <span className="text-xs sm:text-sm text-ink-muted line-through">
            {formatNumber(price)}
          </span>
          <Badge tone="brand">{toPersianDigits(discountPercent)}٪ تخفیف</Badge>
        </div>
      ) : null}
      <div className="flex items-baseline gap-1 text-ink">
        <span className={mainPriceClass}>{formatNumber(finalPrice)}</span>
        <span className="text-xs font-medium text-ink-muted">تومان</span>
      </div>
    </div>
  );
}
