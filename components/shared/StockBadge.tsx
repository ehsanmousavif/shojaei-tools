import { Badge } from "@/components/ui/Badge";
import { getStockStatus } from "@/lib/catalog";
import { toPersianDigits } from "@/lib/format";

interface StockBadgeProps {
  stockQuantity: number;
  showCount?: boolean;
  className?: string;
}

export function StockBadge({
  stockQuantity,
  showCount = false,
  className,
}: StockBadgeProps) {
  const status = getStockStatus(stockQuantity);

  if (status === "out_of_stock") {
    return (
      <Badge tone="danger" className={className}>
        ناموجود
      </Badge>
    );
  }

  if (status === "low_stock") {
    return (
      <Badge tone="warning" className={className}>
        {showCount
          ? `فقط ${toPersianDigits(stockQuantity)} عدد باقی‌مانده`
          : "موجودی محدود"}
      </Badge>
    );
  }

  return (
    <Badge tone="success" className={className}>
      {showCount
        ? `موجود در انبار (${toPersianDigits(stockQuantity)})`
        : "موجود در انبار"}
    </Badge>
  );
}
